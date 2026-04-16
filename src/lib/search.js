import { knowledgeBase } from "../data/knowledgeBase";

const STOPWORDS = new Set([
  "и",
  "в",
  "во",
  "на",
  "по",
  "о",
  "об",
  "про",
  "для",
  "это",
  "как",
  "что",
  "когда",
  "ли",
  "а",
  "но",
  "из",
  "от",
  "к",
  "у",
  "при",
  "там",
  "ещё",
  "еще",
]);

const FOCUS_RULES = [
  {
    patterns: ["жалоб", "обжал", "фас", "спор", "отклон"],
    message:
      "Если вопрос про спор или жалобу, сначала смотрю антимонопольный контур и сроки обжалования.",
    related: ["135-ФЗ", "44-ФЗ", "223-ФЗ"],
  },
  {
    patterns: ["обеспеч", "гаранти", "возврат"],
    message:
      "Если вопрос про обеспечение заявки или исполнения, проверьте сумму, срок и условия возврата.",
    related: ["44-ФЗ", "223-ФЗ"],
  },
  {
    patterns: ["аукцион", "торг", "заявк", "допуск", "шаг"],
    message:
      "Для аукциона ищу требования к участнику, сроки подачи, площадку и правила торгов.",
    related: ["44-ФЗ", "223-ФЗ"],
  },
  {
    patterns: ["223", "корпорат", "госучаст", "положение"],
    message:
      "Для корпоративных закупок ключевым становится положение о закупке и внутренняя модель процедуры.",
    related: ["223-ФЗ"],
  },
  {
    patterns: ["275", "оборон", "го з", "гособорон"],
    message:
      "Для оборонного заказа нужен специальный контур: контракт, кооперация и усиленный контроль.",
    related: ["275-ФЗ"],
  },
];

function normalizeText(value) {
  return value
    .toLowerCase()
    .replaceAll("ё", "е")
    .replace(/[^a-zа-я0-9\s-]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(value) {
  return normalizeText(value)
    .split(" ")
    .filter((token) => token && !STOPWORDS.has(token));
}

function scoreDocument(query, tokens, document) {
  const haystack = normalizeText(
    [document.label, document.title, document.scope, document.summary, ...(document.keywords || [])].join(" "),
  );

  let score = 0;

  if (haystack.includes(normalizeText(query))) {
    score += 40;
  }

  if (normalizeText(query).includes(normalizeText(document.label))) {
    score += 28;
  }

  for (const token of tokens) {
    if (normalizeText(document.label).includes(token)) {
      score += 16;
    }

    if ((document.keywords || []).some((keyword) => normalizeText(keyword).includes(token))) {
      score += 10;
    }

    if (normalizeText(document.title).includes(token)) {
      score += 6;
    }

    if (normalizeText(document.summary).includes(token)) {
      score += 4;
    }

    if (normalizeText(document.scope).includes(token)) {
      score += 2;
    }
  }

  if ((document.relatedLaws || []).some((relatedLaw) => normalizeText(query).includes(normalizeText(relatedLaw)))) {
    score += 14;
  }

  return score;
}

function buildFocusNotes(query) {
  const normalizedQuery = normalizeText(query);
  return FOCUS_RULES.filter((rule) =>
    rule.patterns.some((pattern) => normalizedQuery.includes(normalizeText(pattern))),
  );
}

function buildAnswer(query, rankedDocuments) {
  const primary = rankedDocuments[0];
  const focusNotes = buildFocusNotes(query);
  const lines = [];

  if (!primary) {
    return [
      "В локальной базе нет точного совпадения.",
      "Попробуй добавить номер закона, тип процедуры или слово вроде «аукцион», «жалоба» или «обеспечение».",
    ].join(" ");
  }

  lines.push(`Ближайший ответ — ${primary.label}: ${primary.summary}.`);

  if (primary.kind === "law") {
    lines.push(`Это нормативная опора для темы «${primary.scope.toLowerCase()}».`);
  } else {
    lines.push(`Это практический сценарий, который обычно опирается на ${primary.relatedLaws.join(" и ")}.`);
  }

  if (focusNotes.length > 0) {
    lines.push(focusNotes[0].message);
  }

  const supportingLaws = new Set();
  rankedDocuments.forEach((document) => {
    if (document.kind === "law") {
      supportingLaws.add(document.label);
    }
    (document.relatedLaws || []).forEach((relatedLaw) => supportingLaws.add(relatedLaw));
  });

  if (supportingLaws.size > 0) {
    lines.push(`Рядом по запросу стоят: ${Array.from(supportingLaws).slice(0, 3).join(", ")}.`);
  }

  lines.push("Если хочешь, сузим ответ до срока, документа, жалобы или этапа процедуры.");

  return lines.join(" ");
}

function buildMood(query, rankedDocuments) {
  if (!query.trim()) {
    return "calm";
  }

  if (rankedDocuments.length === 0) {
    return "stern";
  }

  if (rankedDocuments[0].score >= 42) {
    return "thumbs";
  }

  if (rankedDocuments[0].kind === "guide") {
    return "wink";
  }

  if (normalizeText(query).includes("?")) {
    return "pondering";
  }

  return "smile";
}

export function consultKnowledgeBase(query) {
  const tokens = tokenize(query);
  const rankedDocuments = knowledgeBase
    .map((document) => ({
      ...document,
      score: scoreDocument(query, tokens, document),
    }))
    .filter((document) => document.score > 0)
    .sort((left, right) => right.score - left.score);

  const answer = buildAnswer(query, rankedDocuments);
  const mood = buildMood(query, rankedDocuments);
  const focusNotes = buildFocusNotes(query);
  const summary = rankedDocuments.length
    ? `Нашёл ${rankedDocuments.length} релевантных записей`
    : "Точного совпадения нет";

  return {
    answer,
    mood,
    summary,
    results: rankedDocuments.slice(0, 4),
    focusNotes,
  };
}

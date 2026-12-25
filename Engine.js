/*!
 * NOX AI — Smart Coding & Problem-Solving Engine (engine.js v1.0)
 * 100% Client-Side | Zero API Keys | Zero External Dependencies | RTL Arabic + English
 *
 * Modules inside engine.js:
 *  1. Arabic / Iraqi / English Normalizer & Fuzzy Matcher (Levenshtein + Dice Bigram + Token Overlap)
 *  2. Dynamic Multi-Language Code Synthesizer (SQL CRUD, Python Class/CLI/FastAPI/Flask/Bot,
 *     JS Class/Module/REST/Component, HTML Components, CSS Gradients/Glass/Animations)
 *  3. Algorithms & Data Structures Library (16 classic algorithms in Python + JavaScript + Big-O)
 *  4. Deep Code Analyzer & Security Auditor (12 languages, cyclomatic complexity, 0-100 score, grade)
 *  5. Live JavaScript Sandbox Runner (captures console.log, return value, execution time)
 *  6. Code Formatter / Beautifier (JS/JSON/HTML/CSS/SQL) & Minifier (with byte savings %)
 *  7. JSON Validator + Schema Converter (→ TypeScript Interface / Python Dataclass / SQL Table)
 *  8. Live Regex Tester & Arabic Token Explainer
 *  9. Error Doctor (diagnoses 18 common JS/Python/Web/Git/SQL/HTTP errors with exact fixes)
 * 10. Language & Framework Comparisons Matrix (10 key tech comparisons)
 * 11. Developer Encoders & Converters (Base64, URL, Hex/Bin/Oct/Dec, ASCII, Color HEX↔RGB↔HSL + WCAG Contrast)
 * 12. Scientific Math, Equation Solver (Linear & Quadratic) & Statistics Calculator
 *
 * Usage in app.js (place right above window.NOX_BUILD):
 *   if (typeof window.NOX_ENGINE === 'function') {
 *     const eng = window.NOX_ENGINE(text);
 *     if (eng) return eng;
 *   }
 */
(function (root) {
  'use strict';

  // =====================================================================
  // 1. NORMALIZER & FUZZY MATCHING ENGINE (Arabic / Iraqi / English)
  // =====================================================================
  const FILLER_WORDS = new Set([
    'ممكن', 'اريد', 'أريد', 'ابغى', 'أبغى', 'سويلي', 'سوي', 'اكتبلي', 'اعمل', 'اعملي',
    'انطيني', 'اعطيني', 'عطيني', 'هات', 'لو', 'سمحت', 'فضلك', 'من', 'في', 'على', 'الى',
    'عن', 'مع', 'يا', 'هذا', 'هذه', 'شنو', 'شلون', 'كيف', 'ليش', 'هل', 'تكدر', 'تقدر',
    'please', 'can', 'you', 'give', 'me', 'write', 'create', 'make', 'build', 'a', 'an', 'the'
  ]);

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670]/g, '') // remove tashkeel
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/ـ/g, '') // tatweel
      .replace(/(.)\1{2,}/g, '$1$1') // collapse 3+ repeated chars (هلاااا -> هلاا)
      .replace(/[^\u0600-\u06FFa-z0-9\s_:.,;/#+\-*=^(){}[\]<>'"\\@!?%&|$~`]/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanTokens(str) {
    return normalize(str)
      .replace(/[^\u0600-\u06FFa-z0-9\s]/gi, ' ')
      .split(/\s+/)
      .filter(t => t && !FILLER_WORDS.has(t));
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const prev = new Array(n + 1);
    const curr = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      curr[0] = i;
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= n; j++) prev[j] = curr[j];
    }
    return prev[n];
  }

  function diceCoefficient(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    if (a.length < 2 || b.length < 2) return 0;
    const bigrams = new Map();
    for (let i = 0; i < a.length - 1; i++) {
      const bg = a.slice(i, i + 2);
      bigrams.set(bg, (bigrams.get(bg) || 0) + 1);
    }
    let inter = 0;
    for (let i = 0; i < b.length - 1; i++) {
      const bg = b.slice(i, i + 2);
      const count = bigrams.get(bg) || 0;
      if (count > 0) {
        bigrams.set(bg, count - 1);
        inter++;
      }
    }
    return (2 * inter) / (a.length + b.length - 2);
  }

  function fuzzyScore(query, candidate) {
    const nq = normalize(query);
    const nc = normalize(candidate);
    if (!nq || !nc) return 0;
    if (nq === nc) return 1;
    if (nq.includes(nc)) return Math.min(0.95, 0.72 + nc.length / Math.max(nq.length, nc.length) * 0.25);

    const tq = cleanTokens(nq);
    const tc = cleanTokens(nc);
    let tokenScore = 0;
    if (tc.length > 0 && tq.length > 0) {
      let hits = 0;
      for (const ct of tc) {
        let best = 0;
        for (const qt of tq) {
          if (qt === ct) { best = 1; break; }
          if (qt.length >= 3 && ct.length >= 3) {
            const dist = levenshtein(qt, ct);
            const maxL = Math.max(qt.length, ct.length);
            const sim = 1 - dist / maxL;
            if (sim > best) best = sim;
          }
        }
        hits += best;
      }
      tokenScore = hits / tc.length;
    }
    const dice = diceCoefficient(nq, nc);
    return Math.max(tokenScore * 0.9, dice * 0.85);
  }

  function bestFuzzyMatch(query, items, minScore) {
    const threshold = minScore || 0.62;
    let best = null, bestVal = 0;
    for (const item of items) {
      for (const k of item.keys) {
        const s = fuzzyScore(query, k);
        if (s > bestVal) {
          bestVal = s;
          best = item;
        }
      }
    }
    return bestVal >= threshold ? { item: best, score: bestVal } : null;
  }

  // =====================================================================
  // 2. HELPERS: Parameter Extraction (names, fields, colors, numbers)
  // =====================================================================
  const COLOR_MAP = {
    'ازرق': '#3b82f6', 'أزرق': '#3b82f6', 'blue': '#3b82f6',
    'احمر': '#ef4444', 'أحمر': '#ef4444', 'red': '#ef4444',
    'اخضر': '#10b981', 'أخضر': '#10b981', 'green': '#10b981',
    'ذهبي': '#f59e0b', 'اصفر': '#eab308', 'أصفر': '#eab308', 'gold': '#f59e0b', 'yellow': '#eab308',
    'بنفسجي': '#8b5cf6', 'ارجواني': '#a855f7', 'purple': '#8b5cf6',
    'وردي': '#ec4899', 'pink': '#ec4899',
    'سماوي': '#06b6d4', 'تركوازي': '#14b8a6', 'cyan': '#06b6d4',
    'برتقالي': '#f97316', 'orange': '#f97316',
    'اسود': '#111827', 'أسود': '#111827', 'black': '#111827',
    'ابيض': '#f8fafc', 'أبيض': '#f8fafc', 'white': '#f8fafc'
  };

  function extractName(text, fallback) {
    const m = text.match(/(?:اسمه|اسمها|باسم|يسمى|سميه|named|called)\s+["'«»]?([a-zA-Z0-9_\u0600-\u06FF]+)["'«»]?/i);
    return m ? m[1] : fallback;
  }

  function extractFields(text, fallback) {
    const m = text.match(/(?:حقول|اعمدة|أعمدة|الحقول|الاعمدة|الأعمدة|columns|fields)\s*[:：]?\s*([a-zA-Z0-9_,\s،\u0600-\u06FF]+)/i);
    if (!m) return fallback;
    const raw = m[1].split(/\s+(?:بلون|لون|نوع|مع|بـ|in|with)\s+/i)[0];
    const parts = raw.split(/[,،]+/).map(s => s.trim().replace(/\s+/g, '_')).filter(Boolean);
    return parts.length >= 1 ? parts.slice(0, 12) : fallback;
  }

  function extractColor(text, fallback) {
    const hex = text.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/);
    if (hex) return hex[0];
    const n = normalize(text);
    for (const [k, v] of Object.entries(COLOR_MAP)) {
      if (n.includes(normalize(k))) return v;
    }
    return fallback;
  }

  function inferSqlType(col) {
    const c = col.toLowerCase();
    if (c === 'id' || c.endsWith('_id')) return 'INTEGER PRIMARY KEY';
    if (/(age|count|qty|quantity|score|level|year|rank|num|number|عمر|عدد|نقاط)/.test(c)) return 'INTEGER';
    if (/(price|salary|amount|total|cost|rate|rating|balance|سعر|راتب|مبلغ|تقييم)/.test(c)) return 'DECIMAL(10, 2)';
    if (/(is_|has_|active|verified|enabled|flag|مفعل|نشط)/.test(c)) return 'BOOLEAN DEFAULT 0';
    if (/(date|time|created|updated|birth|تاريخ|وقت)/.test(c)) return 'DATETIME DEFAULT CURRENT_TIMESTAMP';
    if (/(bio|desc|description|body|content|note|message|وصف|محتوى|رساله)/.test(c)) return 'TEXT';
    return 'VARCHAR(255)';
  }

  function inferTsType(val) {
    if (val === null) return 'null';
    if (Array.isArray(val)) return val.length ? inferTsType(val[0]) + '[]' : 'any[]';
    const t = typeof val;
    if (t === 'string' || t === 'number' || t === 'boolean') return t;
    if (t === 'object') return 'Record<string, any>';
    return 'any';
  }

  function inferPyType(val) {
    if (val === null) return 'None';
    if (Array.isArray(val)) return val.length ? `list[${inferPyType(val[0])}]` : 'list';
    const t = typeof val;
    if (t === 'string') return 'str';
    if (t === 'number') return Number.isInteger(val) ? 'int' : 'float';
    if (t === 'boolean') return 'bool';
    if (t === 'object') return 'dict';
    return 'Any';
  }

  // =====================================================================
  // 3. ALGORITHMS & DATA STRUCTURES LIBRARY (16 Classics, Py + JS + Big-O)
  // =====================================================================
  const ALGORITHMS = [
    {
      keys: ['binary search', 'بحث ثنائي', 'البحث الثنائي'],
      title: 'Binary Search (البحث الثنائي)',
      complexity: 'الوقت: O(log n) | الذاكرة: O(1) — يتطلب مصفوفة مرتّبة',
      py: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print(binary_search([2, 5, 8, 12, 16, 23, 38], 16))  # 4`,
      js: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
console.log(binarySearch([2, 5, 8, 12, 16, 23, 38], 16)); // 4`
    },
    {
      keys: ['quick sort', 'quicksort', 'ترتيب سريع', 'فرز سريع'],
      title: 'Quick Sort (الترتيب السريع)',
      complexity: 'المتوسط: O(n log n) | الأسوأ: O(n²) | الذاكرة: O(log n)',
      py: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    mid = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + mid + quick_sort(right)

print(quick_sort([34, 7, 23, 32, 5, 62]))`,
      js: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const mid = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  return [...quickSort(left), ...mid, ...quickSort(right)];
}
console.log(quickSort([34, 7, 23, 32, 5, 62]));`
    },
    {
      keys: ['merge sort', 'mergesort', 'ترتيب الدمج', 'فرز الدمج'],
      title: 'Merge Sort (ترتيب الدمج)',
      complexity: 'الوقت دائماً: O(n log n) | الذاكرة: O(n) | مستقر (Stable)',
      py: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    return res + left[i:] + right[j:]`,
      js: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  const res = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    res.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return [...res, ...left.slice(i), ...right.slice(j)];
}`
    },
    {
      keys: ['bubble sort', 'ترتيب الفقاعه', 'فرز الفقاعه'],
      title: 'Bubble Sort (ترتيب الفقاعة)',
      complexity: 'الأسوأ: O(n²) | الأفضل (مرتّب): O(n) | الذاكرة: O(1)',
      py: `def bubble_sort(arr):
    a = arr[:]
    n = len(a)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break
    return a`,
      js: `function bubbleSort(arr) {
  const a = [...arr];
  for (let i = 0; i < a.length; i++) {
    let swapped = false;
    for (let j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return a;
}`
    },
    {
      keys: ['bfs', 'breadth first', 'البحث بالعرض', 'بحث بالعرض'],
      title: 'BFS — Breadth-First Search (البحث بالعرض)',
      complexity: 'الوقت: O(V + E) | الذاكرة: O(V) — يجد أقصر مسار بدون أوزان',
      py: `from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in graph.get(node, []):
            if nxt not in visited:
                visited.add(nxt)
                queue.append(nxt)
    return order`,
      js: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const nxt of graph[node] || []) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        queue.push(nxt);
      }
    }
  }
  return order;
}`
    },
    {
      keys: ['dfs', 'depth first', 'البحث بالعمق', 'بحث بالعمق'],
      title: 'DFS — Depth-First Search (البحث بالعمق)',
      complexity: 'الوقت: O(V + E) | الذاكرة: O(V)',
      py: `def dfs(graph, node, visited=None, order=None):
    if visited is None: visited, order = set(), []
    visited.add(node)
    order.append(node)
    for nxt in graph.get(node, []):
        if nxt not in visited:
            dfs(graph, nxt, visited, order)
    return order`,
      js: `function dfs(graph, node, visited = new Set(), order = []) {
  visited.add(node);
  order.push(node);
  for (const nxt of graph[node] || []) {
    if (!visited.has(nxt)) dfs(graph, nxt, visited, order);
  }
  return order;
}`
    },
    {
      keys: ['dijkstra', 'ديكسترا', 'اقصر مسار'],
      title: 'Dijkstra Shortest Path (ديكسترا لأقصر مسار)',
      complexity: 'الوقت: O((V + E) log V) مع Priority Queue',
      py: `import heapq

def dijkstra(graph, start):
    dist = {node: float('inf') for node in graph}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      js: `function dijkstra(graph, start) {
  const dist = {};
  for (const node in graph) dist[node] = Infinity;
  dist[start] = 0;
  const visited = new Set();
  while (visited.size < Object.keys(graph).length) {
    let u = null;
    for (const k in dist) {
      if (!visited.has(k) && (u === null || dist[k] < dist[u])) u = k;
    }
    if (u === null || dist[u] === Infinity) break;
    visited.add(u);
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  return dist;
}`
    },
    {
      keys: ['linked list', 'قائمه مرتبطه', 'قائمة مرتبطة'],
      title: 'Singly Linked List (القائمة المرتبطة)',
      complexity: 'الإدخال في البداية: O(1) | البحث: O(n)',
      py: `class Node:
    def __init__(self, val, nxt=None):
        self.val = val
        self.next = nxt

class LinkedList:
    def __init__(self):
        self.head = None
    def push_front(self, val):
        self.head = Node(val, self.head)
    def to_list(self):
        out, cur = [], self.head
        while cur:
            out.append(cur.val)
            cur = cur.next
        return out`,
      js: `class Node {
  constructor(val, next = null) { this.val = val; this.next = next; }
}
class LinkedList {
  constructor() { this.head = null; }
  pushFront(val) { this.head = new Node(val, this.head); }
  toArray() {
    const out = [];
    for (let c = this.head; c; c = c.next) out.push(c.val);
    return out;
  }
}`
    },
    {
      keys: ['stack', 'مكدس', 'lifo'],
      title: 'Stack (المكدس - LIFO)',
      complexity: 'Push / Pop / Peek: O(1)',
      py: `class Stack:
    def __init__(self): self._data = []
    def push(self, x): self._data.append(x)
    def pop(self): return self._data.pop() if self._data else None
    def peek(self): return self._data[-1] if self._data else None
    def is_empty(self): return len(self._data) == 0`,
      js: `class Stack {
  #data = [];
  push(x) { this.#data.push(x); }
  pop() { return this.#data.pop(); }
  peek() { return this.#data.at(-1); }
  isEmpty() { return this.#data.length === 0; }
}`
    },
    {
      keys: ['queue', 'طابور', 'fifo'],
      title: 'Queue (الطابور - FIFO)',
      complexity: 'Enqueue / Dequeue: O(1)',
      py: `from collections import deque

class Queue:
    def __init__(self): self._q = deque()
    def enqueue(self, x): self._q.append(x)
    def dequeue(self): return self._q.popleft() if self._q else None
    def is_empty(self): return not self._q`,
      js: `class Queue {
  #items = {};
  #head = 0; #tail = 0;
  enqueue(x) { this.#items[this.#tail++] = x; }
  dequeue() {
    if (this.isEmpty()) return undefined;
    const val = this.#items[this.#head];
    delete this.#items[this.#head++];
    return val;
  }
  isEmpty() { return this.#head === this.#tail; }
}`
    },
    {
      keys: ['fibonacci', 'فيبوناتشي'],
      title: 'Fibonacci (DP - برمجة ديناميكية)',
      complexity: 'الوقت: O(n) | الذاكرة: O(1)',
      py: `def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

print([fibonacci(i) for i in range(10)])`,
      js: `function fibonacci(n) {
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}
console.log(Array.from({ length: 10 }, (_, i) => fibonacci(i)));`
    },
    {
      keys: ['prime', 'اعداد اوليه', 'أعداد أولية', 'عدد اولي', 'sieve'],
      title: 'Sieve of Eratosthenes (الأعداد الأولية)',
      complexity: 'الوقت: O(n log log n) | الذاكرة: O(n)',
      py: `def sieve_primes(n):
    is_prime = [True] * (n + 1)
    is_prime[:2] = [False, False]
    for p in range(2, int(n ** 0.5) + 1):
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
    return [i for i, ok in enumerate(is_prime) if ok]`,
      js: `function sievePrimes(n) {
  const isPrime = Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  for (let p = 2; p * p <= n; p++) {
    if (isPrime[p]) for (let m = p * p; m <= n; m += p) isPrime[m] = false;
  }
  return isPrime.reduce((acc, ok, i) => (ok ? [...acc, i] : acc), []);
}`
    },
    {
      keys: ['palindrome', 'تناظر', 'باليندروم'],
      title: 'Palindrome Check (فحص الكلمة المتناظرة)',
      complexity: 'الوقت: O(n) | الذاكرة: O(n)',
      py: `def is_palindrome(s):
    clean = ''.join(ch.lower() for ch in s if ch.isalnum())
    return clean == clean[::-1]`,
      js: `const isPalindrome = s => {
  const c = s.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]/gi, '');
  return c === [...c].reverse().join('');
};`
    },
    {
      keys: ['factorial', 'مضروب', 'فاكتوريال'],
      title: 'Factorial (المضروب n!)',
      complexity: 'الوقت: O(n) | الذاكرة: O(1)',
      py: `def factorial(n):
    res = 1
    for i in range(2, n + 1):
        res *= i
    return res`,
      js: `function factorial(n) {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}`
    },
    {
      keys: ['gcd', 'lcm', 'قاسم مشترك', 'مضاعف مشترك'],
      title: 'GCD & LCM (خوارزمية إقليدس)',
      complexity: 'الوقت: O(log min(a, b)) | الذاكرة: O(1)',
      py: `def gcd(a, b):
    while b:
        a, b = b, a % b
    return abs(a)

def lcm(a, b):
    return abs(a * b) // gcd(a, b) if a and b else 0`,
      js: `const gcd = (a, b) => {
  while (b) [a, b] = [b, a % b];
  return Math.abs(a);
};
const lcm = (a, b) => (a && b ? Math.abs(a * b) / gcd(a, b) : 0);`
    },
    {
      keys: ['knapsack', 'حقيبه', '0/1 knapsack', 'برمجه ديناميكيه'],
      title: '0/1 Knapsack (مشكلة الحقيبة - DP)',
      complexity: 'الوقت: O(n × W) | الذاكرة: O(W)',
      py: `def knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)
    return dp[capacity]`,
      js: `function knapsack(weights, values, capacity) {
  const dp = Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let c = capacity; c >= weights[i]; c--) {
      dp[c] = Math.max(dp[c], dp[c - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}`
    }
  ];

  // =====================================================================
  // 4. ERROR DOCTOR (18 Common Programming / Web / Git / SQL Errors)
  // =====================================================================
  const ERROR_DOCTOR = [
    {
      keys: ['syntaxerror', 'syntax error', 'خطا نحوي'],
      title: 'SyntaxError (خطأ نحوي في بنية الكود)',
      cause: 'نقص قوس `)` أو `}` أو `:` أو فاصلة أو علامة تنصيص غير مغلقة.',
      fix: 'راجع رقم السطر المذكور **والسطر اللي قبله مباشرة**، وتأكد من توازن الأقواس وعلامات التنصيص.'
    },
    {
      keys: ['typeerror', 'is not a function', 'cannot read properties'],
      title: 'TypeError (استخدام نوع بيانات غلط)',
      cause: 'غالباً حاولت تستدعي متغير قيمته `undefined` أو `null` أو مو دالة.',
      fix: 'استخدم Optional Chaining في JS: `user?.name` وتأكد قبل النداء بـ `if (typeof fn === "function") fn()`.'
    },
    {
      keys: ['referenceerror', 'is not defined', 'غير معرف'],
      title: 'ReferenceError (متغير أو دالة غير معرّفة)',
      cause: 'استخدمت اسم متغير قبل تعريفه أو بخطأ إملائي أو خارج نطاقه (Scope).',
      fix: 'تأكد من تطابق الحروف الكبيرة والصغيرة (`userName` ≠ `username`) ومن ربط ملف JS الصحيح في HTML.'
    },
    {
      keys: ['indentationerror', 'unexpected indent', 'مسافه بادئه'],
      title: 'IndentationError (Python)',
      cause: 'خطأ في المسافات البادئة بعد `:` أو خلط بين `Tab` و`Space`.',
      fix: 'وحّد كل الكود بـ **4 مسافات** لكل مستوى ولا تخلط Tab مع Space أبداً.'
    },
    {
      keys: ['keyerror', 'key error'],
      title: 'KeyError (Python Dictionary)',
      cause: 'طلبت مفتاح غير موجود داخل Dictionary.',
      fix: 'استخدم `data.get("key", "default")` بدل `data["key"]` حتى ما ينهار البرنامج.'
    },
    {
      keys: ['indexerror', 'list index out of range'],
      title: 'IndexError (خارج حدود القائمة)',
      cause: 'وصلت لرقم عنصر أكبر من طول القائمة (آخر index هو `len(arr) - 1`).',
      fix: 'تحقق دائماً بـ `if idx < len(arr):` أو استخدم `for item in arr:` مباشرة.'
    },
    {
      keys: ['modulenotfounderror', 'no module named'],
      title: 'ModuleNotFoundError (مكتبة بايثون ناقصة)',
      cause: 'المكتبة مو منصّبة أو تشتغل على بيئة Python غير اللي نصّبت فيها.',
      fix: 'نفّذ `python -m pip install اسم_المكتبة` (مو بس `pip install`).'
    },
    {
      keys: ['cors', 'access-control-allow-origin'],
      title: 'خطأ CORS (حظر المتصفح للطلب)',
      cause: 'السيرفر اللي تطلب منه API ما يسمح لـ domain موقعك بالقراءة منه.',
      fix: 'لا تحلّه من الواجهة فقط: فعّل هيدر `Access-Control-Allow-Origin` على السيرفر، أو مرّر الطلب عبر Backend/Proxy خاص بك.'
    },
    {
      keys: ['404', 'not found'],
      title: 'HTTP 404 Not Found',
      cause: 'المسار أو اسم الملف غلط (في GitHub Pages الحروف الكبيرة/الصغيرة تفرق!).',
      fix: 'تأكد من اسم الملف الدقيق (مثلاً `coder.js` مو `Coder.js`) ومجلد الرفع.'
    },
    {
      keys: ['500', 'internal server error'],
      title: 'HTTP 500 Internal Server Error',
      cause: 'خطأ برمجي داخل السيرفر (Backend) مو بالمتصفح.',
      fix: 'افحص سجلات السيرفر (Logs) لتشوف الـ Stack Trace الكامل للخطأ.'
    },
    {
      keys: ['git push', 'rejected', 'non-fast-forward'],
      title: 'Git Push Rejected (non-fast-forward)',
      cause: 'على GitHub توجد تعديلات أحدث من نسختك المحلية.',
      fix: 'نفّذ بالترتيب:\n`git pull --rebase origin main`\nوبعدها:\n`git push origin main`'
    },
    {
      keys: ['merge conflict', 'conflict', 'تعارض git'],
      title: 'Git Merge Conflict (تعارض دمج)',
      cause: 'نفس السطر انعدّل بنسختين مختلفتين.',
      fix: 'افتح الملف، احذف علامات `<<<<<<<` و`=======` و`>>>>>>>`، اختار الكود الصح، وبعدها `git add . && git commit`.'
    },
    {
      keys: ['nullpointerexception', 'nullreferenceexception', 'null reference'],
      title: 'NullReference / NullPointerException',
      cause: 'متغير كائن (Object) قيمته `null` وحاولت توصل لخاصية داخله (مشهور في Unity C# وJava).',
      fix: 'في Unity تأكد أنك سحبت العنصر بالـ Inspector، واضف فحص `if (obj != null)` قبل الاستخدام.'
    },
    {
      keys: ['stack overflow', 'maximum call stack', 'recursionerror'],
      title: 'Stack Overflow / RecursionError',
      cause: 'دالة تستدعي نفسها بلا نهاية (Missing Base Case).',
      fix: 'تأكد وجود شرط توقف واضح في أول الدالة (مثل `if (n <= 0) return 0;`).'
    },
    {
      keys: ['segfault', 'segmentation fault'],
      title: 'Segmentation Fault (C / C++)',
      cause: 'وصول لمكان غير مسموح بالذاكرة (مؤشر null أو تجاوز حجم مصفوفة).',
      fix: 'شغّل مع `-fsanitize=address -g` في gcc/clang حتى يطبعلك السطر الدقيق.'
    },
    {
      keys: ['zerodivisionerror', 'division by zero'],
      title: 'Division By Zero (القسمة على صفر)',
      cause: 'المقام صار 0 وقت التشغيل.',
      fix: 'افحص قبل القسمة: `if (b !== 0) result = a / b;`.'
    },
    {
      keys: ['nan', 'is nan'],
      title: 'NaN (Not a Number في JavaScript)',
      cause: 'عملية حسابية على نص غير رقمي أو `undefined`.',
      fix: 'حوّل بـ `Number(val)` وافحص بـ `Number.isFinite(num)` قبل ما تستخدم النتيجة.'
    },
    {
      keys: ['sql syntax', 'no such table', 'duplicate entry'],
      title: 'أخطاء SQL الشائعة',
      cause: 'اسم جدول غلط، جدول ما انشأ بعد، أو تكرار قيمة في عمود UNIQUE/PRIMARY KEY.',
      fix: 'استخدم `CREATE TABLE IF NOT EXISTS` وتأكد من علامات الاقتباس المفردة `\'value\'` للنصوص.'
    }
  ];

  // =====================================================================
  // 5. TECH COMPARISON MATRIX
  // =====================================================================
  const COMPARISONS = [
    {
      keys: ['python و js', 'python vs js', 'بايثون وجافاسكربت', 'بايثون ولا جافاسكربت'],
      text: `⚖️ مقارنة Python ضد JavaScript:\n• **JavaScript**: ملكة الويب (تشتغل بالمتصفح + Backend عبر Node.js)، ممتازة للمواقع، الألعاب الخفيفة، وتطبيقات الويب التفاعلية.\n• **Python**: أسهل للمبتدئين، ملكة الذكاء الاصطناعي، تحليل البيانات، السكربتات، وبوتات تيليجرام/ديسكورد.\n• **الخلاصة**: تريد مواقع ومتصفح ← JS | تريد AI وبيانات وبوتات ← Python.`
    },
    {
      keys: ['sql و nosql', 'sql vs nosql', 'sqlite و firebase', 'firebase و supabase'],
      text: `⚖️ مقارنة قواعد البيانات:\n• **SQL (SQLite / PostgreSQL / MySQL)**: جداول وعلاقات واضحة، ممتازة للمتاجر، الفواتير، والبيانات المترابطة.\n• **NoSQL (Firestore / MongoDB)**: مستندات مرنة JSON، سريعة لبرامج الشات والتطبيقات اللحظية.\n• **نصيحة مجانية**: ابدأ بـ **Supabase** (PostgreSQL) أو **Firebase Spark** (Firestore).`
    },
    {
      keys: ['unity و unreal', 'unity vs unreal', 'يونيتي و انريل', 'unity و godot', 'godot'],
      text: `⚖️ مقارنة محركات الألعاب:\n• **Godot**: مجاني بالكامل وخفيف جداً (ممتاز 2D و3D متوسط)، لغة GDScript سهلة تشبه Python.\n• **Unity**: الأقوى للموبايل والألعاب 2D/3D، لغة C#، مجتمع ضخم جداً.\n• **Unreal Engine**: أقوى رسوميات 3D واقعية، لغة C++ وBlueprints، يحتاج جهاز قوي.`
    },
    {
      keys: ['react و vue', 'react vs vue', 'react و html'],
      text: `⚖️ HTML/JS العادي ضد React:\n• **HTML + CSS + JS (Vanilla)**: خفيف وسريع بدون إعدادات — أنسب اختيار لمشاريع مثل NOX AI على GitHub Pages.\n• **React / Vue**: يسهّل إدارة الواجهات الضخمة والمعقدة (تطبيقات كبيرة بآلاف المكونات).`
    },
    {
      keys: ['tcp و udp', 'tcp vs udp'],
      text: `⚖️ مقارنة TCP ضد UDP:\n• **TCP**: موثوق ومرتب (يتأكد من وصول كل حزمة) ← للويب، الملفات، الدردشة.\n• **UDP**: أسرع وأقل تأخيراً (بدون انتظار تأكيد) ← للألعاب الأونلاين، البث الحي، المكالمات.`
    },
    {
      keys: ['git و github', 'git vs github'],
      text: `⚖️ الفرق بين Git و GitHub:\n• **Git**: برنامج يُثبّت على جهازك لتتبع تاريخ التعديلات بالكود (يشتغل حتى أوفلاين).\n• **GitHub**: موقع سحابي ترفع عليه مستودعات Git، تتعاون مع فرق، وتنشر مواقعك (GitHub Pages).`
    },
    {
      keys: ['get و post', 'get vs post', 'put و patch'],
      text: `⚖️ أوامر HTTP API:\n• **GET**: جلب بيانات (تظهر بالرابط).\n• **POST**: إنشاء بيانات جديدة (تُرسل بالـ Body).\n• **PUT / PATCH**: تعديل كامل (PUT) أو جزئي (PATCH).\n• **DELETE**: حذف عنصر.`
    },
    {
      keys: ['let و const و var', 'var let const'],
      text: '⚖️ المتغيرات في JavaScript:\n• **const**: ثابت لا يُعاد إسناده (استخدمه دائماً أولاً).\n• **let**: يتغير ضمن نطاق `{ }` فقط.\n• **var**: قديم (يتجاهل `{ }` ويسبب أخطاء) — تجنّبه.'
    },
    {
      keys: ['== و ===', 'double equals triple equals'],
      text: `⚖️ في JavaScript:\n• \`==\` يقارن بعد تحويل الأنواع (\`5 == "5"\` ← true) وهذا يسبب أخطاء.\n• \`===\` يقارن القيمة **والنوع** (\`5 === "5"\` ← false) — استخدم \`===\` دائماً.`
    },
    {
      keys: ['async await و promise', 'promise و async'],
      text: '⚖️ التعامل مع العمليات غير المتزامنة في JS:\n• **Promise (`.then/.catch`)**: الطريقة الكلاسيكية.\n• **async / await**: نفس الفكرة لكن أنظف وأسهل قراءة مع `try { ... } catch (err) { ... }`.'
    }
  ];

  // =====================================================================
  // 6. DEEP CODE ANALYZER & SECURITY AUDITOR (0–100 Quality Score)
  // =====================================================================
  function detectLanguage(code) {
    if (/(^\s*<!DOCTYPE html|<html\b|<div\b|<script\b|<style\b)/im.test(code)) return 'HTML / Web';
    if (/(\bdef\s+\w+\s*\(|\bimport\s+\w+\b.*:\s*$|^\s*elif\b|print\()/m.test(code)) return 'Python';
    if (/(\bSELECT\b|\bCREATE TABLE\b|\bINSERT INTO\b|\bUPDATE\b.*\bSET\b)/i.test(code)) return 'SQL';
    if (/(#include\s*<|std::cout|int\s+main\s*\()/m.test(code)) return 'C / C++';
    if (/(\busing\s+UnityEngine|\bMonoBehaviour\b|\bConsole\.WriteLine)/m.test(code)) return 'C#';
    if (/(\bpublic\s+static\s+void\s+main|\bSystem\.out\.println)/m.test(code)) return 'Java';
    if (/(\<\?php|\$\w+\s*=)/m.test(code)) return 'PHP';
    if (/(\blocal\s+\w+\s*=|\bthen\b[\s\S]*\bend\b|\bgame:GetService)/m.test(code)) return 'Lua (Roblox)';
    if (/(^[.#]?[a-z0-9_-]+\s*\{[^}]*:[^}]*;)/im.test(code) && !/\bfunction\b/.test(code)) return 'CSS';
    if (/^\s*[\[{][\s\S]*[\]}]\s*$/.test(code)) {
      try { JSON.parse(code); return 'JSON'; } catch (_) {}
    }
    if (/(^#!\/bin\/bash|\bgit\s+(clone|commit|push|pull)|\bnpm\s+install)/m.test(code)) return 'Bash / CLI';
    if (/(\bfunction\b|\bconst\s+\w+|\blet\s+\w+|=>|console\.log|document\.)/.test(code)) return 'JavaScript';
    return 'كود عام';
  }

  function analyzeCodeDeep(code) {
    const lines = code.split(/\r?\n/);
    const lang = detectLanguage(code);
    let blank = 0, comments = 0;
    for (const ln of lines) {
      const t = ln.trim();
      if (!t) blank++;
      else if (t.startsWith('//') || t.startsWith('#') || t.startsWith('/*') || t.startsWith('*') || t.startsWith('<!--') || t.startsWith('--')) comments++;
    }
    const codeLines = Math.max(0, lines.length - blank - comments);
    const funcs = (code.match(/\b(function|def|class|func|fn)\s+\w+|=>/g) || []).length;
    const branches = (code.match(/\b(if|else\s+if|elif|for|while|switch|case|catch|\?\s*[^:])\b/g) || []).length;
    const complexity = 1 + branches;

    const issues = [];
    const warnings = [];
    let score = 100;

    // Bracket balance check
    const pairs = [['(', ')'], ['{', '}'], ['[', ']']];
    for (const [o, c] of pairs) {
      const oc = (code.match(new RegExp('\\' + o, 'g')) || []).length;
      const cc = (code.match(new RegExp('\\' + c, 'g')) || []).length;
      if (oc !== cc) {
        issues.push(`أقواس غير متوازنة: \`${o}\` عددها ${oc} بينما \`${c}\` عددها ${cc}.`);
        score -= 15;
      }
    }

    // Security checks
    if (/\beval\s*\(/.test(code)) {
      issues.push('خطر أمني عالي: استخدام `eval()` يسمح بتنفيذ كود خبيث.');
      score -= 20;
    }
    if (/new\s+Function\s*\(/.test(code)) {
      warnings.push('ملاحظة أمنية: `new Function()` مشابه لـ `eval()`، تجنبه مع مدخلات المستخدم.');
      score -= 10;
    }
    if (/\.innerHTML\s*=/.test(code)) {
      warnings.push('حماية XSS: عند عرض نص من المستخدم استخدم `textContent` بدل `innerHTML`.');
      score -= 8;
    }
    if (/(SELECT|INSERT|UPDATE|DELETE).*(\+\s*\w+|f["']|"\s*\+\s*|\$\{)/i.test(code)) {
      issues.push('خطر SQL Injection: لا تدمج مدخلات المستخدم داخل استعلام SQL — استخدم Prepared Statements (`?`).');
      score -= 22;
    }
    if (/(api[_-]?key|secret|password|token)\s*[:=]\s*["'][A-Za-z0-9_\-]{6,}["']/i.test(code)) {
      issues.push('خطر تسريب أسرار: لا تكتب مفاتيح API أو كلمات مرور مباشرة داخل الكود (استخدم متغيرات البيئة `.env`).');
      score -= 20;
    }
    if (/http:\/\/(?!localhost|127\.0\.0\.1)/i.test(code)) {
      warnings.push('أمان الشبكة: يوجد رابط `http://` غير مشفّر — الأفضل `https://`.');
      score -= 4;
    }

    // JS checks
    if (lang === 'JavaScript' || lang === 'HTML / Web') {
      if (/\bvar\s+\w+/.test(code)) { warnings.push('أفضل ممارسة JS: استبدل `var` بـ `const` أو `let`.'); score -= 3; }
      if (/[^=!]==[^=]/.test(code)) { warnings.push('أفضل ممارسة JS: استخدم `===` بدل `==`.'); score -= 3; }
      if (/\bconsol\./.test(code)) { issues.push('خطأ إملائي: `consol.` ← الصحيح `console.`.'); score -= 10; }
      if (/getElementByID/.test(code)) { issues.push('خطأ إملائي: `getElementByID` ← الصحيح `getElementById`.'); score -= 10; }
      if (/\.length\(\)/.test(code)) { issues.push('`length` خاصية وليست دالة — احذف `()`.'); score -= 10; }
    }

    // Python checks
    if (lang === 'Python') {
      lines.forEach((ln, i) => {
        const t = ln.trim();
        if (/^(def|class|if|elif|else|for|while|try|except|finally|with)\b/.test(t) && !t.endsWith(':') && !t.startsWith('#')) {
          issues.push(`سطر ${i + 1}: ناقصه نقطتين \`:\` في نهاية جملة Python.`);
          score -= 10;
        }
      });
      if (/\t/.test(code) && /^  +\S/m.test(code)) {
        issues.push('يوجد خلط بين Tab والمسافات في Python (يسبب IndentationError).');
        score -= 12;
      }
      if (/except\s*:/.test(code)) {
        warnings.push('تجنب `except:` الفارغ — الأفضل `except Exception as e:`.');
        score -= 5;
      }
    }

    // HTML tag check
    if (lang === 'HTML / Web') {
      ['div', 'script', 'style', 'form', 'button', 'section', 'table', 'ul', 'ol', 'header', 'main', 'footer'].forEach(tag => {
        const o = (code.match(new RegExp('<' + tag + '\\b', 'gi')) || []).length;
        const c = (code.match(new RegExp('</' + tag + '>', 'gi')) || []).length;
        if (o > c) {
          issues.push(`HTML: وسم \`<${tag}>\` مفتوح (${o}) ومغلق (${c}).`);
          score -= 8;
        }
      });
    }

    if (lang === 'JSON') {
      try { JSON.parse(code); } catch (e) {
        issues.push('JSON غير صالح: ' + e.message);
        score -= 30;
      }
    }

    score = Math.max(0, Math.min(100, score));
    const grade = score >= 95 ? 'A+' : score >= 85 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : 'D';
    const parts = [
      `📊 تحليل NOX العميق (${lang}) — التقييم: ${score}/100 (${grade})`,
      `• الأسطر: ${lines.length} (كود: ${codeLines} | تعليقات: ${comments} | فارغة: ${blank})`,
      `• الدوال/الكلاسات: ${funcs} | التعقيد الدوري (Cyclomatic): ~${complexity}`
    ];
    if (issues.length) parts.push('\n❌ أخطاء ومخاطر:\n' + issues.map(x => '• ' + x).join('\n'));
    if (warnings.length) parts.push('\n⚠️ تحسينات مقترحة:\n' + warnings.map(x => '• ' + x).join('\n'));
    if (!issues.length && !warnings.length) parts.push('\n✅ الكود ممتاز، متوازن، وخالٍ من المخاطر الشائعة!');
    return parts.join('\n');
  }

  // =====================================================================
  // 7. FORMATTER / BEAUTIFIER & MINIFIER
  // =====================================================================
  function formatCode(code) {
    const trimmed = code.trim();
    // Try JSON pretty-print first
    if (/^[\[{]/.test(trimmed)) {
      try { return JSON.stringify(JSON.parse(trimmed), null, 2); } catch (_) {}
    }
    // Generic brace/tag beautifier
    let out = '';
    let indent = 0;
    const isHtml = /<[^>]+>/.test(trimmed) && !/\bfunction\b/.test(trimmed);
    if (isHtml) {
      const tokens = trimmed.replace(/>\s*</g, '>\n<').split('\n');
      for (let t of tokens) {
        t = t.trim();
        if (!t) continue;
        if (/^<\//.test(t)) indent = Math.max(0, indent - 1);
        out += '  '.repeat(indent) + t + '\n';
        if (/^<[^!/][^>]*[^/]>$/.test(t) && !/^<(br|hr|img|input|meta|link)\b/i.test(t) && !/<\/[^>]+>$/.test(t)) {
          indent++;
        }
      }
      return out.trim();
    }
    // JS / CSS / C-like
    const clean = trimmed.replace(/;\s*/g, ';\n').replace(/\{\s*/g, ' {\n').replace(/\s*\}/g, '\n}\n');
    for (let ln of clean.split('\n')) {
      ln = ln.trim();
      if (!ln) continue;
      if (ln.startsWith('}')) indent = Math.max(0, indent - 1);
      out += '  '.repeat(indent) + ln + '\n';
      if (ln.endsWith('{')) indent++;
    }
    return out.trim();
  }

  function minifyCode(code) {
    const origBytes = code.length;
    const min = code
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|\s)\/\/.*$/gm, '$1')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*([{};:,=()<>+\-*/])\s*/g, '$1')
      .trim();
    const saved = origBytes > 0 ? Math.round((1 - min.length / origBytes) * 100) : 0;
    return { code: min, orig: origBytes, compressed: min.length, saved };
  }

  // =====================================================================
  // 8. LIVE SAFE JS RUNNER
  // =====================================================================
  function runJsSandbox(userCode) {
    const logs = [];
    const fakeConsole = {
      log: (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      warn: (...args) => logs.push('⚠️ ' + args.join(' ')),
      error: (...args) => logs.push('❌ ' + args.join(' '))
    };
    const start = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    try {
      // Block obviously dangerous browser APIs inside sandbox scope
      const fn = new Function(
        'console', 'fetch', 'XMLHttpRequest', 'localStorage', 'sessionStorage', 'document', 'window', 'alert', 'confirm', 'prompt',
        `"use strict";\n${userCode}`
      );
      const ret = fn(fakeConsole, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined);
      const ms = (((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now()) - start).toFixed(2);
      const out = [];
      if (logs.length) out.push('📤 المخرجات:\n' + logs.join('\n'));
      if (ret !== undefined) out.push('↩️ القيمة المُرجعة: ' + (typeof ret === 'object' ? JSON.stringify(ret, null, 2) : String(ret)));
      if (!out.length) out.push('✅ تنفّذ الكود بدون أخطاء (ما طبع شي — استخدم console.log).');
      return { text: `⚡ تنفيذ JavaScript (${ms} ms):\n\n${out.join('\n\n')}` };
    } catch (e) {
      return { text: `❌ خطأ أثناء التنفيذ:\n${e.name}: ${e.message}` };
    }
  }

  // =====================================================================
  // 9. DYNAMIC CODE SYNTHESIZER (Generates real custom code from prompt!)
  // =====================================================================
  function synthesizeCode(rawText) {
    const q = normalize(rawText);
    const wantsPy = /(بايثون|python|\bpy\b)/.test(q);
    const wantsSql = /\bsql\b|جدول بيانات|قاعده بيانات|سكوال/.test(q);
    const wantsJs = /(جافاسكربت|جافاسكريبت|javascript|\bjs\b|نود|node)/.test(q);
    const wantsHtml = /(بطاقه|كارد|card|هيرو|hero|اسعار|pricing|faq|اسئله شائعه|بروفايل|ملف شخصي|تسجيل دخول|login|نموذج)/.test(q);

    // SQL CRUD Generator
    if (wantsSql && /(جدول|table|انشئ|سوي|اكتب|crud)/.test(q)) {
      const table = extractName(rawText, 'users');
      const cols = extractFields(rawText, ['id', 'name', 'email', 'age', 'created_at']);
      const defs = cols.map(c => `  ${c} ${inferSqlType(c)}`).join(',\n');
      const nonId = cols.filter(c => c.toLowerCase() !== 'id' && c.toLowerCase() !== 'created_at');
      const ph = nonId.map(() => '?').join(', ');
      const sampleVals = nonId.map(c => {
        const t = inferSqlType(c);
        if (t.startsWith('INT')) return '25';
        if (t.startsWith('DEC')) return '99.50';
        if (t.startsWith('BOOL')) return '1';
        return `'sample_${c}'`;
      }).join(', ');
      const updateSet = nonId.slice(0, 2).map(c => `${c} = ?`).join(', ') || `${cols[0]} = ?`;
      return {
        text: `تم توليد مخطط SQL كامل مع عمليات CRUD لجدول \`${table}\`:`,
        code: `-- إنشاء الجدول\nCREATE TABLE IF NOT EXISTS ${table} (\n${defs}\n);\n\n-- إضافة سجل (Insert)\nINSERT INTO ${table} (${nonId.join(', ')}) VALUES (${sampleVals});\n-- (بالمعلمات الآمنة): INSERT INTO ${table} (${nonId.join(', ')}) VALUES (${ph});\n\n-- قراءة الكل (Select)\nSELECT * FROM ${table} ORDER BY ${cols[0]} DESC LIMIT 20;\n\n-- تحديث (Update)\nUPDATE ${table} SET ${updateSet} WHERE ${cols[0]} = ?;\n\n-- حذف (Delete)\nDELETE FROM ${table} WHERE ${cols[0]} = ?;`
      };
    }

    // Python Class / API / CLI Generator
    if (wantsPy && /(كلاس|class|صنف)/.test(q)) {
      const cls = extractName(rawText, 'Item');
      const fields = extractFields(rawText, ['name', 'price', 'quantity']);
      const args = fields.join(', ');
      const assigns = fields.map(f => `        self.${f} = ${f}`).join('\n');
      const dictItems = fields.map(f => `            "${f}": self.${f}`).join(',\n');
      const sampleArgs = fields.map((f, i) => /(age|price|num|qty|count|score|id)/.test(f.toLowerCase()) ? String((i + 1) * 10) : `"value_${i + 1}"`).join(', ');
      return {
        text: `كلاس Python كامل باسم \`${cls}\` مع تحويل JSON و\`__repr__\`:`,
        code: `from dataclasses import dataclass, asdict\nimport json\n\nclass ${cls}:\n    def __init__(self, ${args}):\n${assigns}\n\n    def to_dict(self):\n        return {\n${dictItems}\n        }\n\n    def to_json(self):\n        return json.dumps(self.to_dict(), ensure_ascii=False, indent=2)\n\n    def __repr__(self):\n        return f"${cls}({self.to_dict()})"\n\n# تجربة الاستخدام\nobj = ${cls}(${sampleArgs})\nprint(obj.to_json())`
      };
    }

    if (wantsPy && /(api|fastapi|خادم|سيرفر|rest)/.test(q)) {
      const res = extractName(rawText, 'items');
      const fields = extractFields(rawText, ['title', 'price']);
      const modelLines = fields.map(f => `    ${f}: ${/(price|age|count|qty|score|id)/.test(f.toLowerCase()) ? 'float' : 'str'}`).join('\n');
      return {
        text: `سيرفر REST API احترافي بـ FastAPI لإدارة \`${res}\` (تشغيل: \`uvicorn main:app --reload\`):`,
        code: `from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\n\napp = FastAPI(title="NOX ${res} API")\n\nclass ${res.charAt(0).toUpperCase() + res.slice(1)}In(BaseModel):\n${modelLines}\n\ndb = {}\ncounter = 1\n\n@app.get("/${res}")\ndef list_all():\n    return list(db.values())\n\n@app.post("/${res}")\ndef create(item: ${res.charAt(0).toUpperCase() + res.slice(1)}In):\n    global counter\n    record = {"id": counter, **item.model_dump()}\n    db[counter] = record\n    counter += 1\n    return record\n\n@app.get("/${res}/{item_id}")\ndef get_one(item_id: int):\n    if item_id not in db:\n        raise HTTPException(404, "Not found")\n    return db[item_id]\n\n@app.delete("/${res}/{item_id}")\ndef delete_one(item_id: int):\n    if item_id not in db:\n        raise HTTPException(404, "Not found")\n    return db.pop(item_id)`
      };
    }

    // JavaScript Class Generator
    if (wantsJs && /(كلاس|class|صنف)/.test(q)) {
      const cls = extractName(rawText, 'Item');
      const fields = extractFields(rawText, ['id', 'name', 'value']);
      return {
        text: `كلاس JavaScript ES6+ جاهز باسم \`${cls}\`:`,
        code: `class ${cls} {\n  constructor({ ${fields.join(', ')} }) {\n${fields.map(f => `    this.${f} = ${f};`).join('\n')}\n  }\n\n  toJSON() {\n    return { ${fields.map(f => `${f}: this.${f}`).join(', ')} };\n  }\n\n  static fromJSON(json) {\n    return new ${cls}(typeof json === 'string' ? JSON.parse(json) : json);\n  }\n}`
      };
    }

    // HTML Component Synthesizer (Card / Pricing / FAQ / Login)
    if (wantsHtml) {
      const color = extractColor(rawText, '#3b82f6');
      const title = extractName(rawText, 'NOX AI');
      if (/(اسعار|pricing|خطط|باقات)/.test(q)) {
        return {
          text: `قسم خطط أسعار (Pricing Table) عصري بلون \`${color}\`:`,
          code: `<section dir="rtl" style="display:flex;gap:16px;flex-wrap:wrap;justify-content:center;padding:24px;font-family:system-ui;background:#0f172a;color:#fff;border-radius:16px;">\n  <div style="background:#1e293b;padding:24px;border-radius:14px;width:230px;text-align:center;">\n    <h3>البداية</h3><div style="font-size:32px;font-weight:700;margin:12px 0;">مجاناً</div>\n    <p style="opacity:.75;">المزايا الأساسية للاستخدام اليومي</p>\n    <button style="width:100%;padding:10px;border:0;border-radius:10px;background:#334155;color:#fff;cursor:pointer;">اختر الخطة</button>\n  </div>\n  <div style="background:#1e293b;padding:24px;border-radius:14px;width:230px;text-align:center;border:2px solid ${color};box-shadow:0 0 24px ${color}44;">\n    <h3>احترافي ⭐</h3><div style="font-size:32px;font-weight:700;margin:12px 0;color:${color};">$9 / شهر</div>\n    <p style="opacity:.75;">سرعة عالية + أدوات متقدمة</p>\n    <button style="width:100%;padding:10px;border:0;border-radius:10px;background:${color};color:#fff;font-weight:700;cursor:pointer;">ابدأ الآن</button>\n  </div>\n</section>`
        };
      }
      if (/(faq|اسئله شائعه)/.test(q)) {
        return {
          text: `قسم أسئلة شائعة تفاعلي (FAQ Accordion) بدون JS خارجي:`,
          code: `<div dir="rtl" style="max-width:560px;margin:auto;font-family:system-ui;display:grid;gap:10px;">\n  <details style="background:#1e293b;color:#fff;padding:14px 18px;border-radius:12px;border-right:4px solid ${color};">\n    <summary style="cursor:pointer;font-weight:700;">شلون أبدأ استخدام ${title}؟</summary>\n    <p style="opacity:.85;margin-top:8px;">مباشرة من المتصفح بدون أي تحميل أو تسجيل معقد.</p>\n  </details>\n  <details style="background:#1e293b;color:#fff;padding:14px 18px;border-radius:12px;border-right:4px solid ${color};">\n    <summary style="cursor:pointer;font-weight:700;">هل يعمل على الموبايل؟</summary>\n    <p style="opacity:.85;margin-top:8px;">إي، التصميم متجاوب بالكامل مع الموبايل والبيسي.</p>\n  </details>\n</div>`
        };
      }
      if (/(بطاقه|كارد|card)/.test(q)) {
        return {
          text: `بطاقة UI عصرية (Glass Card) باسم \`${title}\` ولون \`${color}\`:`,
          code: `<div dir="rtl" style="max-width:300px;background:rgba(30,41,59,0.85);backdrop-filter:blur(12px);border:1px solid ${color}55;border-radius:18px;padding:22px;color:#fff;font-family:system-ui;box-shadow:0 12px 30px rgba(0,0,0,.35);">\n  <div style="width:48px;height:48px;border-radius:12px;background:${color};display:grid;place-items:center;font-size:22px;margin-bottom:14px;">⚡</div>\n  <h3 style="margin:0 0 8px;">${title}</h3>\n  <p style="margin:0 0 16px;opacity:.78;line-height:1.6;">تصميم أنيق وسريع وجاهز للدمج في موقعك مباشرة.</p>\n  <button style="background:${color};color:#fff;border:0;padding:10px 18px;border-radius:10px;cursor:pointer;font-weight:600;width:100%;">جرّب الآن</button>\n</div>`
        };
      }
    }

    return null;
  }

  // =====================================================================
  // 10. COLOR CONVERTER (HEX ↔ RGB ↔ HSL + WCAG Contrast)
  // =====================================================================
  function hexToRgb(hex) {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    const n = parseInt(h, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  }

  function luminance({ r, g, b }) {
    const a = [r, g, b].map(v => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  }

  function contrastRatio(c1, c2) {
    const l1 = luminance(c1), l2 = luminance(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  // =====================================================================
  // 11. MATH, EQUATION SOLVER & STATISTICS
  // =====================================================================
  function solveQuadratic(a, b, c) {
    if (a === 0) {
      if (b === 0) return c === 0 ? 'عدد لا نهائي من الحلول.' : 'لا يوجد حل.';
      return `معادلة خطية:\nx = ${(-c / b).toFixed(4).replace(/\.?0+$/, '')}`;
    }
    const d = b * b - 4 * a * c;
    if (d > 0) {
      const x1 = (-b + Math.sqrt(d)) / (2 * a);
      const x2 = (-b - Math.sqrt(d)) / (2 * a);
      return `المميز Δ = ${d} (حلّان حقيقيان):\n• x₁ = ${x1.toFixed(4).replace(/\.?0+$/, '')}\n• x₂ = ${x2.toFixed(4).replace(/\.?0+$/, '')}`;
    }
    if (d === 0) {
      const x = -b / (2 * a);
      return `المميز Δ = 0 (حل وحيد مكرر):\n• x = ${x.toFixed(4).replace(/\.?0+$/, '')}`;
    }
    const real = (-b / (2 * a)).toFixed(4).replace(/\.?0+$/, '');
    const imag = (Math.sqrt(-d) / (2 * a)).toFixed(4).replace(/\.?0+$/, '');
    return `المميز Δ = ${d} (حلّان مركبان):\n• x₁ = ${real} + ${imag}i\n• x₂ = ${real} - ${imag}i`;
  }

  function computeStats(nums) {
    const sorted = [...nums].sort((a, b) => a - b);
    const n = nums.length;
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const variance = nums.reduce((acc, x) => acc + (x - mean) ** 2, 0) / n;
    const std = Math.sqrt(variance);
    return `📊 إحصاء (${n} أرقام):\n• المجموع: ${sum}\n• المتوسط: ${mean.toFixed(3).replace(/\.?0+$/, '')}\n• الوسيط: ${median}\n• الأصغر/الأكبر: ${sorted[0]} / ${sorted[n - 1]}\n• الانحراف المعياري: ${std.toFixed(3).replace(/\.?0+$/, '')}`;
  }

  // =====================================================================
  // 12. MAIN DISPATCHER — window.NOX_ENGINE(rawText)
  // =====================================================================
  function noxEngine(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return null;
    const q = normalize(text);

    // 0) Help / Commands menu
    if (/(اوامر المحرك|مساعده المحرك|قدرات المحرك|engine help|اوامر نوكس)/.test(q)) {
      return {
        text: `⚡ محرك **NOX Engine v1.0** — الأوامر الجاهزة:\n` +
          `• **تحليل عميق + تقييم 0-100**: \`حلل الكود: ...\`\n` +
          `• **تشغيل JS حقيقي**: \`شغل js: console.log(2+2)\`\n` +
          `• **ترتيب / ضغط كود**: \`رتب الكود: ...\` | \`ضغط الكود: ...\`\n` +
          `• **JSON → TypeScript/Python/SQL**: \`json: {"name":"Ali","age":20}\`\n` +
          `• **اختبار Regex**: \`regex: /\\d+/ على عمري 21 سنة\`\n` +
          `• **توليد كود مخصص**: \`جدول sql باسم users حقول id, name, email\` أو \`كلاس بايثون اسمه Student حقول name, grade\`\n` +
          `• **16 خوارزمية (Py + JS)**: \`خوارزمية binary search\` / \`dijkstra\` / \`quick sort\`\n` +
          `• **طبيب الأخطاء (18 خطأ)**: \`خطأ CORS\` / \`خطأ IndentationError\` / \`خطأ git push\`\n` +
          `• **مقارنات تقنية**: \`python vs js\` / \`sql vs nosql\` / \`unity vs unreal\`\n` +
          `• **تشفير وتحويل أنظمة عد**: \`base64: مرحبا\` | \`فك base64: ...\` | \`حول 255 الى hex\`\n` +
          `• **ألوان + تباين WCAG**: \`لون #3b82f6\`\n` +
          `• **معادلات وإحصاء**: \`حل معادلة 1x^2 - 5x + 6 = 0\` | \`احصاء: 10, 20, 30, 40\``
      };
    }

    // 1) Deep Code Analyzer (v3)
    const ana = text.match(/^(?:حلل|تحليل|دقق بعمق|فحص عميق|تقييم الكود)(?: الكود)?\s*:\s*([\s\S]+)$/);
    if (ana && ana[1].trim().length > 2) {
      return { text: analyzeCodeDeep(ana[1].trim()) };
    }

    // 2) Live JavaScript Runner
    const run = text.match(/^(?:شغل|نفذ|run)(?:\s+js|\s+javascript)?\s*:\s*([\s\S]+)$/i);
    if (run && run[1].trim()) {
      return runJsSandbox(run[1].trim());
    }

    // 3) Code Formatter / Beautifier
    const fmt = text.match(/^(?:رتب|نسق|format|beautify)(?: الكود)?\s*:\s*([\s\S]+)$/i);
    if (fmt && fmt[1].trim()) {
      return { text: '✨ تم ترتيب وتنسيق الكود:', code: formatCode(fmt[1].trim()) };
    }

    // 4) Code Minifier
    const mini = text.match(/^(?:ضغط|صغر|minify)(?: الكود)?\s*:\s*([\s\S]+)$/i);
    if (mini && mini[1].trim()) {
      const m = minifyCode(mini[1].trim());
      return {
        text: `🗜️ تم ضغط الكود: ${m.orig} ← ${m.compressed} حرف (توفير ${m.saved}%):`,
        code: m.code
      };
    }

    // 5) JSON Validator + Converter (TS / Python / SQL)
    const jMatch = text.match(/^json\s*:\s*([\s\S]+)$/i);
    if (jMatch) {
      try {
        const obj = JSON.parse(jMatch[1].trim());
        const pretty = JSON.stringify(obj, null, 2);
        const target = Array.isArray(obj) ? obj[0] : obj;
        if (target && typeof target === 'object' && !Array.isArray(target)) {
          const keys = Object.keys(target);
          const ts = `interface Model {\n${keys.map(k => `  ${k}: ${inferTsType(target[k])};`).join('\n')}\n}`;
          const py = `@dataclass\nclass Model:\n${keys.map(k => `    ${k}: ${inferPyType(target[k])}`).join('\n')}`;
          return {
            text: `✅ JSON صالح! (${keys.length} حقول) — وهذا التحويل التلقائي لـ TypeScript و Python:`,
            code: `// Formatted JSON\n${pretty}\n\n// TypeScript Interface\n${ts}\n\n# Python Dataclass\n${py}`
          };
        }
        return { text: '✅ JSON صالح ومنسّق:', code: pretty };
      } catch (e) {
        return { text: `❌ JSON غير صالح:\n${e.message}` };
      }
    }

    // 6) Live Regex Tester
    const rgx = text.match(/^regex\s*:\s*\/(.+?)\/([gimsuy]*)\s+(?:على|في|on)\s+([\s\S]+)$/i);
    if (rgx) {
      try {
        const flags = rgx[2].includes('g') ? rgx[2] : rgx[2] + 'g';
        const re = new RegExp(rgx[1], flags);
        const matches = [...rgx[3].matchAll(re)].map(m => m[0]);
        return {
          text: matches.length
            ? `🔎 Regex \`/${rgx[1]}/${flags}\` طابق **${matches.length}** نتيجة:\n• ${matches.map(m => `\`${m}\``).join(' ، ')}`
            : `🔎 Regex \`/${rgx[1]}/${flags}\` ما لقى أي تطابق في النص.`
        };
      } catch (e) {
        return { text: `❌ تعبير Regex غير صالح: ${e.message}` };
      }
    }

    // 7) Base64 Encode / Decode
    const b64dec = text.match(/^(?:فك|decode)\s*(?:base64|b64)\s*:\s*([\s\S]+)$/i);
    if (b64dec) {
      try {
        const bin = atob(b64dec[1].trim());
        const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
        const decoded = new TextDecoder().decode(bytes);
        return { text: '🔓 تم فك Base64:', code: decoded };
      } catch (_) {
        return { text: '❌ نص Base64 غير صالح.' };
      }
    }
    const b64enc = text.match(/^(?:شفر|encode)?\s*(?:base64|b64)\s*:\s*([\s\S]+)$/i);
    if (b64enc) {
      const bytes = new TextEncoder().encode(b64enc[1].trim());
      let bin = '';
      bytes.forEach(b => { bin += String.fromCharCode(b); });
      return { text: '🔐 تم التشفير بـ Base64:', code: btoa(bin) };
    }

    // 8) URL Encode / Decode
    const urlEnc = text.match(/^(?:url\s*encode|شفر\s*رابط)\s*:\s*([\s\S]+)$/i);
    if (urlEnc) return { text: '🔗 URL Encoded:', code: encodeURIComponent(urlEnc[1].trim()) };
    const urlDec = text.match(/^(?:url\s*decode|فك\s*رابط)\s*:\s*([\s\S]+)$/i);
    if (urlDec) {
      try { return { text: '🔗 URL Decoded:', code: decodeURIComponent(urlDec[1].trim()) }; }
      catch (_) { return { text: '❌ رابط غير صالح للفك.' }; }
    }

    // 9) Number Base Converter (dec / hex / bin / oct)
    const baseM = q.match(/(?:حول|convert)\s+([0-9a-fx]+)\s+(?:الي|to)\s+(hex|bin|oct|dec|ثنائي|ست عشري|عشري|ثماني)/i);
    if (baseM) {
      const raw = baseM[1].trim();
      const target = baseM[2].toLowerCase();
      let num;
      if (raw.startsWith('0x')) num = parseInt(raw, 16);
      else if (raw.startsWith('0b')) num = parseInt(raw.slice(2), 2);
      else if (/^[01]{5,}$/.test(raw) && !/(bin|ثنائي)/.test(target)) num = parseInt(raw, 2);
      else num = parseInt(raw, 10);
      if (Number.isFinite(num)) {
        return {
          text: `🔢 تحويل الرقم \`${raw}\` (عشري: ${num}):\n• **Decimal**: \`${num}\`\n• **Hex**: \`0x${num.toString(16).toUpperCase()}\`\n• **Binary**: \`0b${num.toString(2)}\`\n• **Octal**: \`0o${num.toString(8)}\``
        };
      }
    }

    // 10) Color Converter + WCAG Contrast Checker
    const colM = text.match(/^(?:لون|color)\s*(#[0-9a-fA-F]{3,6})\b/i);
    if (colM) {
      const rgb = hexToRgb(colM[1]);
      if (rgb) {
        const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
        const onWhite = contrastRatio(rgb, { r: 255, g: 255, b: 255 }).toFixed(2);
        const onDark = contrastRatio(rgb, { r: 15, g: 23, b: 42 }).toFixed(2);
        return {
          text: `🎨 تحليل اللون \`${colM[1].toUpperCase()}\`:\n• **RGB**: \`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})\`\n• **HSL**: \`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)\`\n• **التباين (WCAG)**: مع الأبيض \`${onWhite}:1\` | مع الداكن \`${onDark}:1\`\n• **النص الأوضح فوقه**: ${Number(onWhite) >= Number(onDark) ? 'أبيض ✅' : 'داكن ✅'}`
        };
      }
    }

    // 11) Quadratic / Linear Equation Solver
    const eqM = text.match(/(?:حل معادله|حل معادلة|solve)\s*[:：]?\s*([+\-]?\d*\.?\d*)\s*x\^?2\s*([+\-]\s*\d*\.?\d*)\s*x\s*([+\-]\s*\d+\.?\d*)\s*=\s*0/i);
    if (eqM) {
      const parseCoef = s => {
        const t = s.replace(/\s+/g, '');
        if (t === '' || t === '+') return 1;
        if (t === '-') return -1;
        return parseFloat(t);
      };
      return { text: `🧮 ${solveQuadratic(parseCoef(eqM[1]), parseCoef(eqM[2]), parseCoef(eqM[3]))}` };
    }

    // 12) Statistics Calculator
    const stM = text.match(/^(?:احصاء|إحصاء|stats)\s*:\s*([0-9.\-,\s،]+)$/i);
    if (stM) {
      const nums = stM[1].split(/[,،\s]+/).map(Number).filter(Number.isFinite);
      if (nums.length >= 2) return { text: computeStats(nums) };
    }

    // 13) Dynamic Code Synthesizer (SQL / Python / JS / HTML)
    const synth = synthesizeCode(text);
    if (synth) return synth;

    // 14) Algorithms & Data Structures (fuzzy matched)
    if (/(خوارزميه|algorithm|sort|search|bfs|dfs|dijkstra|linked list|stack|queue|fibonacci|prime|palindrome|factorial|gcd|lcm|knapsack|فيبوناتشي|ترتيب|بحث ثنائي|اوليه|مضروب|مكدس|طابور|حقيبه)/.test(q)) {
      const hit = bestFuzzyMatch(q, ALGORITHMS, 0.58);
      if (hit) {
        const a = hit.item;
        const wantsJsOnly = /(جافاسكربت|javascript|\bjs\b)/.test(q) && !/(بايثون|python)/.test(q);
        const wantsPyOnly = /(بايثون|python)/.test(q) && !/(جافاسكربت|javascript|\bjs\b)/.test(q);
        const code = wantsJsOnly ? a.js : wantsPyOnly ? a.py : `# === Python ===\n${a.py}\n\n// === JavaScript ===\n${a.js}`;
        return { text: `🧠 ${a.title}\n• ${a.complexity}`, code };
      }
    }

    // 15) Error Doctor (fuzzy matched)
    if (/(خطا|error|exception|cors|404|500|git push|conflict|nan|segfault|stackoverflow|undefined|null)/.test(q)) {
      const hit = bestFuzzyMatch(q, ERROR_DOCTOR, 0.58);
      if (hit) {
        const e = hit.item;
        return { text: `🩺 **${e.title}**\n• **السبب**: ${e.cause}\n• **الحل**: ${e.fix}` };
      }
    }

    // 16) Tech Comparisons
    if (/(مقارنه|فرق بين|\bvs\b|ولا )/.test(q)) {
      const hit = bestFuzzyMatch(q, COMPARISONS, 0.55);
      if (hit) return { text: hit.item.text };
    }

    return null;
  }

  // Expose public API globally (works in browser & Node.js tests)
  root.NOX_ENGINE = noxEngine;
  root.NOX_FUZZY = { normalize, levenshtein, diceCoefficient, fuzzyScore, bestFuzzyMatch };
  root.NOX_ANALYZE = analyzeCodeDeep;
  root.NOX_FORMAT = formatCode;
  root.NOX_MINIFY = minifyCode;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { NOX_ENGINE: noxEngine, NOX_FUZZY: root.NOX_FUZZY, NOX_ANALYZE: analyzeCodeDeep, NOX_FORMAT: formatCode, NOX_MINIFY: minifyCode };
  }
})(typeof window !== 'undefined' ? window : globalThis);
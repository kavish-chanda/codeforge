const $ = s => document.querySelector(s);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('cf_' + k)) ?? d } catch { return d } };
const save = (k, v) => { try { localStorage.setItem('cf_' + k, JSON.stringify(v)) } catch { alert('Storage is full.') } };
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#tabs button,.tab').forEach(e => e.classList.remove('on'));
    b.classList.add('on'); $('#' + b.dataset.tab).classList.add('on');
});

/* ---------- LEARN ---------- */
const JS = (id, title, text, ex, fn, start, tests) => ({ id, title, text, ex, fn, start, tests });
const Q = (id, title, text, ex, q, opts, a) => ({ id, title, text, ex, q, opts, a });
const TRACKS = [
    {
        name: 'JavaScript', paths: [
            {
                name: 'Basics', lessons: [
                    JS('js1', 'Functions and return', 'A function takes inputs and gives back a value with return.', 'function add(a, b) {\n  return a + b;\n}', 'double', 'function double(n) {\n  // return n times 2\n}', [[[4], 8], [[0], 0], [[-3], -6]]),
                    JS('js2', 'If statements', 'Use if to choose what happens. The % operator gives a remainder.', 'if (n % 2 === 0) { /* even */ }', 'isEven', 'function isEven(n) {\n  // return true or false\n}', [[[2], true], [[7], false], [[0], true]]),
                    JS('js3', 'Strings', 'Strings can be split into characters, reversed, and joined back.', '"abc".split("").reverse().join("")', 'reverse', 'function reverse(s) {\n  \n}', [[['abc'], 'cba'], [[''], ''], [['code'], 'edoc']])]
            },
            {
                name: 'Arrays and loops', lessons: [
                    JS('js4', 'Sum an array', 'Loop over an array and keep a running total.', 'let t = 0;\nfor (const x of arr) t += x;', 'sum', 'function sum(arr) {\n  \n}', [[[[1, 2, 3]], 6], [[[]], 0], [[[5, -5]], 0]]),
                    JS('js5', 'FizzBuzz', 'Return "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both, otherwise the number as a string.', 'n % 15 === 0', 'fizzbuzz', 'function fizzbuzz(n) {\n  \n}', [[[3], 'Fizz'], [[5], 'Buzz'], [[15], 'FizzBuzz'], [[7], '7']])]
            }]
    },
    {
        name: 'C#', paths: [
            {
                name: 'Fundamentals', lessons: [
                    Q('cs1', 'Variables and types', 'C# is strongly typed: every variable has a type.', 'int lives = 3;\nstring name = "Kavish";\nbool alive = true;', 'Which line correctly declares an integer?', ['int x = 5;', 'string x = 5;', 'bool x = "5";'], 0),
                    Q('cs2', 'Methods', 'Methods are reusable blocks of code. void means it returns nothing.', 'static int Add(int a, int b)\n{\n    return a + b;\n}', 'What does void mean as a return type?', ['Returns zero', 'Returns nothing', 'Returns text'], 1),
                    Q('cs3', 'Classes and objects', 'A class is a blueprint. The new keyword builds an object from it.', 'class Player { public int Score; }\nvar p = new Player();', 'Which keyword creates an object?', ['make', 'create', 'new'], 2)]
            },
            {
                name: 'Unity scripting', lessons: [
                    Q('cu1', 'MonoBehaviour', 'Unity scripts inherit from MonoBehaviour so they can hook into the game loop.', 'public class Mover : MonoBehaviour\n{\n    void Start() { }\n    void Update() { }\n}', 'When does Start() run?', ['Every frame', 'Once, before the first frame', 'When the object is destroyed'], 1),
                    Q('cu2', 'Update and Time', 'Update runs every frame. Multiply movement by Time.deltaTime so speed does not depend on frame rate.', 'transform.Translate(Vector3.forward * speed * Time.deltaTime);', 'Why multiply by Time.deltaTime?', ['To make it faster', 'To keep speed the same on any frame rate', 'To rotate the object'], 1)]
            }]
    },
    {
        name: 'Roblox Luau', paths: [
            {
                name: 'Luau basics (runs here)', lessons: [
                    { id: 'lx1', title: 'Loops and print', lua: true, text: 'This editor runs standard Lua, which Luau is built on. Roblox-only parts like the Roblox API are covered in the quiz lessons.', ex: 'for i = 1, 3 do\n  print(i)\nend', task: 'Print the numbers 1 to 3, one per line, using a for loop.', start: '-- your code here\n', expect: '1\n2\n3' },
                    { id: 'lx2', title: 'Tables', lua: true, text: 'Tables are lists and dictionaries. Arrays start at index 1, and the # operator gives the length.', ex: 'local t = {"a", "b"}\nprint(#t) --> 2\nprint(t[1]) --> a', task: 'Print how many items are in the fruits table.', start: 'local fruits = {"apple", "pear", "plum"}\n-- print the length\n', expect: '3' },
                    { id: 'lx3', title: 'Functions', lua: true, text: 'Functions are values. Use local function to define one, and return to give back a result.', ex: 'local function add(a, b)\n  return a + b\nend', task: 'Finish square so that print(square(4)) prints 16.', start: 'local function square(n)\n  \nend\n\nprint(square(4))', expect: '16' }
                ]
            },

            {
                name: 'Roblox scripting', lessons: [
                    Q('lr1', 'Services and Workspace', 'game:GetService gets Roblox services. Workspace holds everything in the 3D world.', 'local ws = game:GetService("Workspace")\nlocal part = ws:FindFirstChild("Door")', 'Which service holds objects in the game world?', ['Lighting', 'Workspace', 'Players'], 1),
                    Q('lr2', 'Events', 'Events let your code react. Connect a function to run when something happens.', 'part.Touched:Connect(function(hit)\n    print(hit.Name)\nend)', 'Which event fires when something touches a Part?', ['Clicked', 'Touched', 'Changed'], 1)]
            }]
    }
];
const SETUP = "CREATE TABLE teams(id INT,name TEXT);INSERT INTO teams VALUES(1,'Red'),(2,'Blue');CREATE TABLE players(name TEXT,score INT,team_id INT);INSERT INTO players VALUES('Ava',70,1),('Ben',40,2),('Cy',90,1);";
const PY = (id, title, text, ex, fn, start, tests) => ({ ...JS(id, title, text, ex, fn, start, tests), py: true });
const QS = (p, rows) => rows.map((r, i) => Q(p + (i + 1), ...r));
TRACKS.push(
    {
        name: 'Python', paths: [
            {
                name: 'Basics', lessons: [
                    PY('py1', 'Functions', 'Python uses def and indentation instead of braces.', 'def add(a, b):\n    return a + b', 'double', 'def double(n):\n    # return n times 2\n    pass', [[[4], 8], [[0], 0], [[-3], -6]]),
                    PY('py2', 'Conditionals', 'Use if, elif, else. The % operator gives a remainder.', 'if n % 2 == 0:\n    print("even")', 'is_even', 'def is_even(n):\n    pass', [[[2], true], [[7], false], [[0], true]]),
                    PY('py3', 'Strings', 'Strings can be sliced. s[::-1] reverses one.', '"abc"[::-1]  # "cba"', 'reverse', 'def reverse(s):\n    pass', [[['abc'], 'cba'], [[''], ''], [['code'], 'edoc']])]
            },
            {
                name: 'Lists and loops', lessons: [
                    PY('py4', 'Total a list', 'Loop over a list with for, or use built-ins like sum().', 'total = 0\nfor x in nums:\n    total += x', 'total', 'def total(nums):\n    pass', [[[[1, 2, 3]], 6], [[[]], 0], [[[5, -5]], 0]]),
                    PY('py5', 'FizzBuzz', 'Return "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both, otherwise the number as a string.', 'n % 15 == 0', 'fizzbuzz', 'def fizzbuzz(n):\n    pass', [[[3], 'Fizz'], [[5], 'Buzz'], [[15], 'FizzBuzz'], [[7], '7']])]
            }]
    },
    {
        name: 'Java', paths: [{
            name: 'Fundamentals', lessons: QS('ja', [
                ['Program structure', 'Every Java program starts in main. Types are declared before names.', 'public class Main {\n    public static void main(String[] args) {\n        int x = 5;\n        System.out.println(x);\n    }\n}', 'Which prints to the console in Java?', ['System.out.println(x);', 'print(x)', 'console.log(x)'], 0],
                ['Arrays', 'Arrays have a fixed size set when you create them.', 'int[] nums = new int[3];\nnums[0] = 10;', 'Which is a valid array declaration?', ['int[] nums = new int[3];', 'int nums = [3];', 'array<int> nums;'], 0],
                ['Interfaces', 'An interface lists methods that a class must provide.', 'interface Shape { double area(); }\nclass Circle implements Shape { /* ... */ }', 'Which keyword makes a class follow an interface?', ['extends', 'implements', 'inherits'], 1]])
        }]
    },
    {
        name: 'Go', paths: [{
            name: 'Fundamentals', lessons: QS('go', [
                ['Variables', 'Go can infer types when you use :=.', 'x := 5\nvar name string = "Go"', 'What does := do?', ['Declares a variable and infers its type', 'Compares two values', 'Starts a loop'], 0],
                ['Functions', 'Functions can return more than one value.', 'func divide(a, b int) (int, error) {\n    // ...\n}', 'Which keyword defines a function?', ['def', 'fn', 'func'], 2],
                ['Goroutines', 'Goroutines run functions at the same time as other code.', 'go doWork()', 'Which keyword starts a goroutine?', ['go', 'async', 'thread'], 0]])
        }]
    },
    {
        name: 'Rust', paths: [{
            name: 'Fundamentals', lessons: QS('ru', [
                ['Mutability', 'Variables are immutable by default. Add mut to change them.', 'let x = 5;\nlet mut y = 5;\ny += 1;', 'How do you make a variable changeable?', ['let mut', 'var', 'let change'], 0],
                ['Ownership', 'Each value has one owner. Assigning a String moves ownership.', 'let a = String::from("hi");\nlet b = a; // a is moved', 'After let b = a; with a String, what happens to a?', ['It still works', 'It was moved and cannot be used', 'It is a copy'], 1],
                ['Option', 'Rust has no null. Option holds either Some(value) or None.', 'let x: Option<i32> = Some(3);', 'What does Rust use instead of null?', ['Option', 'void', 'nil'], 0]])
        }]
    },
    {
        name: 'C++', paths: [{
            name: 'Fundamentals', lessons: QS('cp', [
                ['Output', 'C++ prints with std::cout.', '#include <iostream>\nint main() {\n    std::cout << "Hi";\n}', 'Which prints text in C++?', ['std::cout << "Hi";', 'print("Hi")', 'echo "Hi"'], 0],
                ['Pointers', 'A pointer stores an address. & gets an address, * follows it.', 'int x = 5;\nint* p = &x;\n*p = 6;', 'What does *p = 6 do here?', ['Changes the address', 'Changes the value p points to', 'Deletes p'], 1],
                ['Vectors', 'std::vector is a resizable array.', 'std::vector<int> v = {1, 2};\nv.push_back(3);', 'Which adds an item to the end of a vector?', ['push_back', 'append', 'add'], 0]])
        }]
    },
    {
        name: 'HTML and CSS', paths: [{
            name: 'Web basics (live editor)', lessons: [
                { id: 'hc1', title: 'Links', web: true, text: 'The a tag makes a link. Its href attribute says where it goes.', ex: '<a href="page.html">Home</a>', task: 'Add a link to page.html with the text Home.', start: '<!-- add your link below -->\n', checks: [['Link points to page.html', d => d.querySelector('a')?.getAttribute('href') === 'page.html'], ['Link text is Home', d => d.querySelector('a')?.textContent.trim() === 'Home']] },
                { id: 'hc2', title: 'CSS selectors', web: true, text: 'A class selector starts with a dot. It styles every element with that class.', ex: '.card { color: red; }', task: 'Make the text of the .card paragraph red.', start: '<style>\n  /* style .card here */\n</style>\n<p class="card">Hello</p>', checks: [['.card text is red', (d, w) => w.getComputedStyle(d.querySelector('.card')).color === 'rgb(255, 0, 0)']] },
                { id: 'hc3', title: 'Flexbox', web: true, text: 'display: flex lays children out in a row. justify-content aligns them along that row.', ex: '.row {\n  display: flex;\n  justify-content: center;\n}', task: 'Lay the three boxes out in a row and center them.', start: '<style>\n  .row {\n    \n  }\n</style>\n<div class="row">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>', checks: [['.row uses flexbox', (d, w) => w.getComputedStyle(d.querySelector('.row')).display === 'flex'], ['Items are centered', (d, w) => w.getComputedStyle(d.querySelector('.row')).justifyContent === 'center']] }
            ]
        }]
    },
    {
        name: 'SQL', paths: [{
            name: 'Queries (runs here)', lessons: [
                { id: 'sq1', title: 'SELECT', sql: true, text: 'SELECT reads columns from a table. The players table has name, score, and team_id.', ex: 'SELECT name, score FROM players;', task: 'Select only the name column for every player.', setup: SETUP, start: '-- write your query\n', expect: [['Ava'], ['Ben'], ['Cy']] },
                { id: 'sq2', title: 'WHERE and ORDER BY', sql: true, text: 'WHERE filters rows. ORDER BY sorts them, and DESC puts the highest first.', ex: 'SELECT name FROM players\nWHERE score > 50\nORDER BY score DESC;', task: 'Select the names of players with a score above 50, highest score first.', setup: SETUP, start: '', expect: [['Cy'], ['Ava']] },
                { id: 'sq3', title: 'JOIN', sql: true, text: "JOIN combines two tables using a shared column. The teams table has id and name.", ex: 'SELECT p.name, t.name\nFROM players p\nJOIN teams t ON p.team_id = t.id;', task: "Select each player's name and their team name, ordered by player name.", setup: SETUP, start: '', expect: [['Ava', 'Red'], ['Ben', 'Blue'], ['Cy', 'Red']] }
            ]
        }]
    }
);
const T = n => TRACKS.find(t => t.name === n);
T('JavaScript').paths.push({
    name: 'Intermediate', lessons: [
        JS('js6', 'Filter an array', 'Array methods like filter keep only the items that pass a test.', '[1,2,3].filter(x => x > 1) // [2, 3]', 'evens', 'function evens(arr) {\n  \n}', [[[[1, 2, 3, 4]], [2, 4]], [[[]], []], [[[5, 7]], []]]),
        JS('js7', 'Find the longest', 'Loop through items and remember the best one so far.', 'let best = arr[0];\nfor (const w of arr) if (w.length > best.length) best = w;', 'longest', 'function longest(words) {\n  \n}', [[[['hi', 'hello', 'hey']], 'hello'], [[['a']], 'a'], [[['cat', 'dog', 'bird']], 'bird']]),
        JS('js8', 'Recursion', 'A recursive function calls itself on a smaller problem. It needs a base case to stop.', 'function countdown(n) {\n  if (n === 0) return;\n  countdown(n - 1);\n}', 'factorial', 'function factorial(n) {\n  \n}', [[[0], 1], [[1], 1], [[5], 120]]),
        JS('js9', 'Palindromes', 'A palindrome reads the same backwards. Lowercase the text first so case does not matter.', 's.toLowerCase()', 'isPalindrome', 'function isPalindrome(s) {\n  \n}', [[['Racecar'], true], [['hello'], false], [['A'], true]]),
        JS('js10', 'Remove duplicates', 'A Set stores each value once. Spread it back into an array with [...set].', '[...new Set([1, 1, 2])] // [1, 2]', 'unique', 'function unique(arr) {\n  \n}', [[[[1, 2, 2, 3, 1]], [1, 2, 3]], [[[]], []], [[['a', 'a']], ['a']]])]
});
T('Python').paths.push({
    name: 'More practice', lessons: [
        PY('py6', 'Recursion', 'A function can call itself. Always give it a base case.', 'def countdown(n):\n    if n == 0:\n        return\n    countdown(n - 1)', 'factorial', 'def factorial(n):\n    pass', [[[0], 1], [[1], 1], [[5], 120]]),
        PY('py7', 'List comprehensions', 'A comprehension builds a new list in one line.', '[x * 2 for x in nums if x > 0]', 'evens', 'def evens(nums):\n    pass', [[[[1, 2, 3, 4]], [2, 4]], [[[]], []], [[[5, 7]], []]]),
        PY('py8', 'Palindromes', 'Lowercase the string, then compare it to its reverse.', 's.lower() == s.lower()[::-1]', 'is_palindrome', 'def is_palindrome(s):\n    pass', [[['Racecar'], true], [['hello'], false], [['A'], true]]),
        PY('py9', 'Count words', 'split() breaks a string into a list of words, and len() counts them.', 'len("a b c".split())', 'word_count', 'def word_count(s):\n    pass', [[['a b c'], 3], [['hello'], 1], [[''], 0]])]
});
T('SQL').paths.push({
    name: 'Aggregates and grouping', lessons: [
        { id: 'sq4', title: 'COUNT', sql: true, text: 'Aggregate functions summarize many rows into one value. COUNT(*) counts rows.', ex: 'SELECT COUNT(*) FROM players;', task: 'Select the number of players.', setup: SETUP, start: '', expect: [[3]] },
        { id: 'sq5', title: 'SUM', sql: true, text: 'SUM adds up a numeric column. AVG, MIN, and MAX work the same way.', ex: 'SELECT SUM(score) FROM players;', task: 'Select the total score of all players.', setup: SETUP, start: '', expect: [[200]] },
        { id: 'sq6', title: 'GROUP BY', sql: true, text: 'GROUP BY splits rows into groups so an aggregate runs once per group.', ex: 'SELECT team_id, COUNT(*)\nFROM players\nGROUP BY team_id;', task: 'Select each team name and the total score of its players, ordered by team name. Join players and teams.', setup: SETUP, start: '', expect: [['Blue', 40], ['Red', 160]] },
        { id: 'sq7', title: 'LIMIT', sql: true, text: 'LIMIT caps how many rows come back. Combine it with ORDER BY to find a top result.', ex: 'SELECT name FROM players\nORDER BY score DESC\nLIMIT 1;', task: 'Select the name of the player with the highest score.', setup: SETUP, start: '', expect: [['Cy']] }]
});
T('Roblox Luau').paths.push({
    name: 'More Luau (runs here)', lessons: [
        { id: 'lx4', title: 'Conditionals', lua: true, text: 'Use if, elseif, and else. The % operator gives a remainder.', ex: 'if n % 2 == 0 then\n  print("even")\nend', task: 'Finish parity so it returns "odd" or "even".', start: 'local function parity(n)\n  \nend\n\nprint(parity(7))\nprint(parity(10))', expect: 'odd\neven' },
        { id: 'lx5', title: 'Strings', lua: true, text: 'The string library has helpers like upper, lower, and len.', ex: 'print(string.upper("hi")) --> HI\nprint(#"hello") --> 5', task: 'Print the word hello in uppercase.', start: 'local s = "hello"\n', expect: 'HELLO' },
        { id: 'lx6', title: 'Sum with a loop', lua: true, text: 'ipairs goes through a table in order, giving you the index and the value.', ex: 'for i, v in ipairs(t) do\n  print(v)\nend', task: 'Print the sum of the numbers in the table.', start: 'local nums = {1, 2, 3, 4}\n-- print the total\n', expect: '10' }]
});
T('HTML and CSS').paths.push({
    name: 'More web', lessons: [
        { id: 'hc4', title: 'Lists', web: true, text: 'ul makes a bulleted list. Each item goes in an li tag.', ex: '<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>', task: 'Make a list with exactly three items.', start: '<!-- add your list -->\n', checks: [['There is a ul list', d => !!d.querySelector('ul')], ['It has three items', d => d.querySelectorAll('ul li').length === 3]] },
        { id: 'hc5', title: 'Padding and borders', web: true, text: 'Padding adds space inside an element. Border draws a line around it.', ex: '.box {\n  padding: 20px;\n  border: 2px solid black;\n}', task: 'Give .box 20px of padding and a 2px solid border.', start: '<style>\n  .box {\n    \n  }\n</style>\n<div class="box">Hello</div>', checks: [['Padding is 20px', (d, w) => w.getComputedStyle(d.querySelector('.box')).paddingTop === '20px'], ['Border is 2px', (d, w) => w.getComputedStyle(d.querySelector('.box')).borderTopWidth === '2px']] },
        { id: 'hc6', title: 'Forms', web: true, text: 'The input tag collects data. Its type attribute picks the kind, and placeholder shows a hint.', ex: '<input type="email" placeholder="you@example.com">', task: 'Add an email input with a placeholder, and a button that says Join.', start: '<!-- add your form -->\n', checks: [['Has an email input', d => !!d.querySelector('input[type=email]')], ['Input has a placeholder', d => !!d.querySelector('input[type=email]')?.getAttribute('placeholder')], ['Has a Join button', d => [...d.querySelectorAll('button')].some(b => b.textContent.trim() === 'Join')]] }]
});
T('C#').paths.push({
    name: 'Collections and loops', lessons: QS('cm', [
        ['Lists', 'List<T> is a resizable collection. Arrays have a fixed size.', 'var names = new List<string>();\nnames.Add("Ava");', 'Which type is a resizable collection in C#?', ['int[]', 'List<T>', 'string'], 1],
        ['foreach', 'foreach goes through every item in a collection without needing an index.', 'foreach (var n in names)\n{\n    Console.WriteLine(n);\n}', 'Which loop visits every item in a collection?', ['foreach', 'repeat', 'loopall'], 0],
        ['Properties', 'A property wraps a field with get and set, so you control access to it.', 'public int Score { get; set; }', 'What does get do in a property?', ['Reads the value', 'Deletes the value', 'Creates the class'], 0]])
});
T('C#').paths.push({
    name: 'Unity input and physics', lessons: QS('cn', [
        ['Reading input', 'Input.GetKeyDown is true only on the frame a key is first pressed.', 'if (Input.GetKeyDown(KeyCode.Space))\n{\n    Jump();\n}', 'Which checks that Space was pressed this frame?', ['Input.GetKeyDown(KeyCode.Space)', 'Input.Space()', 'KeyCode.IsPressed'], 0],
        ['Rigidbody', 'A Rigidbody lets physics move an object. Use it instead of editing the position directly.', 'rb.AddForce(Vector3.up * 5f);', 'Which component lets physics move an object?', ['Collider only', 'Rigidbody', 'Transform'], 1],
        ['Prefabs', 'A prefab is a saved object template. Instantiate makes copies of it at runtime.', 'Instantiate(bulletPrefab, pos, rot);', 'Which method spawns a copy of a prefab?', ['Spawn', 'Instantiate', 'Clone'], 1]])
});
T('Roblox Luau').paths.push({
    name: 'More Roblox scripting', lessons: QS('lq', [
        ['Players', 'Players:GetPlayers() returns everyone in the server. PlayerAdded fires when someone joins.', 'game.Players.PlayerAdded:Connect(function(player)\n    print(player.Name)\nend)', 'Which event fires when a player joins?', ['PlayerAdded', 'PlayerJoined', 'OnJoin'], 0],
        ['task.wait', 'task.wait pauses a script. It is the modern replacement for wait.', 'task.wait(2) -- pause 2 seconds', 'Which is the modern way to pause a script?', ['sleep(2)', 'task.wait(2)', 'pause(2)'], 1],
        ['RemoteEvents', 'RemoteEvents send messages between the server and clients. Never trust data the client sends.', 'remote:FireServer(data)\nremote.OnServerEvent:Connect(function(plr, data) end)', 'Which method sends a message from client to server?', ['FireClient', 'FireServer', 'Send'], 1]])
});
T('Java').paths.push({
    name: 'More Java', lessons: QS('jb', [
        ['ArrayList', 'ArrayList is a resizable list. Use add to append.', 'ArrayList<String> names = new ArrayList<>();\nnames.add("Ava");', 'Which type is a resizable list in Java?', ['int[]', 'ArrayList', 'Array'], 1],
        ['Comparing strings', 'Use equals to compare string contents. The == operator compares references.', 'if (a.equals(b)) { }', 'Which compares string contents?', ['a == b', 'a.equals(b)', 'a.same(b)'], 1],
        ['Inheritance', 'extends makes a class inherit fields and methods from another class.', 'class Dog extends Animal { }', 'Which keyword inherits from a class?', ['extends', 'implements', 'inherits'], 0]])
});
T('Go').paths.push({
    name: 'More Go', lessons: QS('gb', [
        ['Slices', 'Slices are Go\'s flexible lists. append adds items and returns the new slice.', 'nums := []int{1, 2}\nnums = append(nums, 3)', 'Which function adds to a slice?', ['append', 'push', 'add'], 0],
        ['Errors', 'Go returns errors as values. Check them right after the call.', 'if err != nil {\n    return err\n}', 'How does Go usually report errors?', ['Exceptions', 'Returned error values', 'Global flags'], 1],
        ['Structs', 'A struct groups related fields into one type.', 'type Player struct {\n    Name  string\n    Score int\n}', 'Which keyword defines a new struct type?', ['class', 'struct', 'object'], 1]])
});
T('Rust').paths.push({
    name: 'More Rust', lessons: QS('rb', [
        ['Borrowing', 'Use & to borrow a value without taking ownership of it.', 'fn len(s: &String) -> usize {\n    s.len()\n}', 'Which symbol borrows a value?', ['&', '*', '#'], 0],
        ['match', 'match compares a value against patterns and the compiler checks you covered every case.', 'match x {\n    1 => println!("one"),\n    _ => println!("other"),\n}', 'What does _ mean in a match?', ['Matches anything else', 'Matches nothing', 'Ends the program'], 0],
        ['Vectors', 'Vec is a growable list. The vec! macro makes one.', 'let mut v = vec![1, 2];\nv.push(3);', 'Which method adds an item to a Vec?', ['push', 'append_item', 'add'], 0]])
});
T('C++').paths.push({
    name: 'More C++', lessons: QS('cq', [
        ['References', 'A reference is another name for an existing variable. It avoids copying.', 'void bump(int& x) {\n    x++;\n}', 'What does int& mean in a parameter?', ['A reference to an int', 'A pointer to a pointer', 'A copy of an int'], 0],
        ['const', 'const marks a value that must not change. The compiler enforces it.', 'const int MAX = 10;', 'What does const do?', ['Makes a value unchangeable', 'Makes a value global', 'Frees memory'], 0],
        ['Classes', 'A class bundles data and functions. Members are private unless you say public.', 'class Player {\npublic:\n    int score;\n};', 'What are class members by default?', ['public', 'private', 'static'], 1]])
});
T('C#').paths.push({
    name: 'Classes in depth', lessons: QS('co', [
        ['Constructors', 'A constructor runs when an object is created and sets it up.', 'class Player {\n    public string Name;\n    public Player(string name) { Name = name; }\n}', 'What is a constructor?', ['A method that runs when an object is created', 'A kind of loop', 'A variable type'], 0],
        ['Inheritance', 'A class can inherit from another using a colon.', 'class Dog : Animal { }', 'Which symbol makes a class inherit in C#?', [':', 'extends', '->'], 0],
        ['null and ?.', 'null means there is no object. The ?. operator skips the call if the object is null.', 'player?.TakeDamage(5);', 'What does ?. do?', ['Skips the call if the object is null', 'Always throws an error', 'Converts to a string'], 0]])
});
T('Java').paths.push({
    name: 'Going further', lessons: QS('jc', [
        ['Return types', 'Every method declares what it returns. void means nothing.', 'static int square(int n) {\n    return n * n;\n}', 'What does the method above return?', ['An int', 'Nothing', 'A String'], 0],
        ['for loops', 'A for loop has a start, a condition, and a step.', 'for (int i = 0; i < 3; i++) {\n    System.out.println(i);\n}', 'How many times does that loop run?', ['2', '3', '4'], 1],
        ['Exceptions', 'try runs risky code. catch handles the error if it fails.', 'try {\n    int x = 10 / 0;\n} catch (ArithmeticException e) { }', 'Which block handles an error?', ['catch', 'handle', 'rescue'], 0]])
});
T('Go').paths.push({
    name: 'Going further', lessons: QS('gc', [
        ['Loops', 'Go has only one loop keyword: for.', 'for i := 0; i < 3; i++ {\n    fmt.Println(i)\n}', 'Which keyword makes loops in Go?', ['while', 'for', 'loop'], 1],
        ['Maps', 'A map stores key and value pairs.', 'ages := map[string]int{"Ava": 12}\nages["Ben"] = 13', 'Which is the type of a map from string to int?', ['map[string]int', 'dict<string,int>', '[string]int'], 0],
        ['Packages', 'Every Go file starts with a package. The fmt package prints text.', 'package main\nimport "fmt"', 'Which package prints text?', ['io', 'fmt', 'print'], 1]])
});
T('Rust').paths.push({
    name: 'Going further', lessons: QS('rc', [
        ['Number types', 'Rust is statically typed. Numbers include i32, u32, and f64.', 'let age: u32 = 12;\nlet pi: f64 = 3.14;', 'Which type is a 64-bit decimal number?', ['i32', 'f64', 'u8'], 1],
        ['impl blocks', 'A struct groups fields. impl adds methods to it.', 'struct Player { score: u32 }\nimpl Player {\n    fn new() -> Self { Player { score: 0 } }\n}', 'Which keyword adds methods to a struct?', ['impl', 'method', 'add'], 0],
        ['Result', 'Result is either Ok(value) or Err(error). The ? operator passes errors to the caller.', 'fn read() -> Result<String, std::io::Error> {\n    // ...\n}', 'What does a Result hold when something fails?', ['Err', 'None', 'Null'], 0]])
});
T('C++').paths.push({
    name: 'Going further', lessons: QS('cr', [
        ['Loops', 'C++ has for, while, and do while loops.', 'for (int i = 0; i < 3; i++) {\n    std::cout << i;\n}', 'Which is a valid C++ for loop?', ['for (int i = 0; i < 3; i++)', 'for i in 0..3', 'foreach i in 3'], 0],
        ['Strings', 'std::string is the standard text type, and += joins text onto it.', 'std::string a = "Hi";\na += " there";', 'Which header gives you std::string?', ['<string>', '<text>', '<chars>'], 0],
        ['new and delete', 'new allocates memory on the heap. You must delete it when done, or it leaks.', 'int* p = new int(5);\ndelete p;', 'What does delete do?', ['Frees heap memory', 'Deletes a file', 'Removes a variable name'], 0]])
});
T('Roblox Luau').paths.push({
    name: 'Going further', lessons: QS('ld', [
        ['Instances', 'Instance.new creates objects in code. Set Parent last so it appears in the game.', 'local part = Instance.new("Part")\npart.Parent = workspace', 'Which creates a new Part in code?', ['Instance.new("Part")', 'Part.create()', 'new Part()'], 0],
        ['TweenService', 'TweenService animates properties like position smoothly over time.', 'TweenService:Create(part, TweenInfo.new(1), {Position = goal}):Play()', 'Which service animates properties smoothly?', ['TweenService', 'RunService', 'Lighting'], 0],
        ['DataStores', 'DataStoreService saves player data between sessions. It only works on the server.', 'local store = DataStoreService:GetDataStore("Coins")', 'Where can DataStores be used?', ['Server scripts only', 'Client scripts only', 'Anywhere'], 0]])
});
const openT = new Set([TRACKS[0].name]);
let pyP;
async function pyFn(code, fn) {
    if (!pyP) pyP = new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js'; s.onload = () => loadPyodide().then(res, rej); s.onerror = () => { pyP = null; rej(new Error('Could not load Python. Check your internet connection.')) }; document.head.appendChild(s) });
    const py = await pyP; py.runPython(code); const f = py.globals.get(fn);
    return (...a) => { const r = f(...a.map(x => py.toPy(x))); return r && r.toJs ? r.toJs() : r };
}
let done = load('done', {});
const COLORS = { JavaScript: '#f7c948', Python: '#5aa9ff', 'C#': '#b07cff', Java: '#ff8b5e', 'Roblox Luau': '#4de0ff', Go: '#4fd6c7', Rust: '#ff7a7a', 'C++': '#7c9bff', 'HTML and CSS': '#ff6fb1', SQL: '#7be07b' };
const ALL = () => TRACKS.flatMap(t => t.paths.flatMap(p => p.lessons.map(l => ({ l, t, p }))));
const HINTS = {
    js1: 'Multiply n by 2 and return it.', js2: 'n % 2 gives the remainder. Even numbers leave 0.', js3: 'split("") makes an array, reverse() flips it, join("") glues it back.', js4: 'Start a total at 0 and add each item in a loop.', js5: 'Check n % 15 first, then 3, then 5. Use String(n) for the fallback.', js6: 'arr.filter(x => x % 2 === 0)', js7: 'Start with the first word and replace it whenever you see a longer one.', js8: 'If n is 0 or 1, return 1. Otherwise return n times factorial(n - 1).', js9: 'Lowercase the string, reverse it, and compare it with the original.', js10: 'new Set(arr) removes duplicates. Spread it into an array with [...].',
    py1: 'return n * 2', py2: 'n % 2 == 0 is already True or False, so return it.', py3: 'Slicing can reverse a string: s[::-1]', py4: 'Use a variable called result, add each number in a for loop, then return result.', py5: 'Check n % 15 first, then 3, then 5. Use str(n) for the fallback.', py6: 'If n is 0 or 1, return 1. Otherwise return n * factorial(n - 1).', py7: '[x for x in nums if x % 2 == 0]', py8: 'Compare s.lower() with s.lower()[::-1].', py9: 'len(s.split()) works, even for an empty string.',
    sq1: 'SELECT, then the column name, then FROM players.', sq2: 'Add WHERE score > 50 and ORDER BY score DESC.', sq3: 'JOIN teams t ON p.team_id = t.id, then ORDER BY p.name.', sq4: 'Use COUNT(*).', sq5: 'Use SUM(score).', sq6: 'JOIN the tables, select t.name and SUM(p.score), then GROUP BY t.name and ORDER BY t.name.', sq7: 'ORDER BY score DESC LIMIT 1, and select only name.',
    lx1: 'for i = 1, 3 do print(i) end', lx2: 'Put # in front of the table name inside print.', lx3: 'return n * n', lx4: 'if n % 2 == 0 then return "even" else return "odd" end', lx5: 'string.upper(s) or s:upper()', lx6: 'Make a total starting at 0, add v inside an ipairs loop, then print total.',
    hc1: 'Use <a href="page.html">Home</a>.', hc2: 'Write .card { color: red; } between the style tags.', hc3: 'Inside .row set display: flex; and justify-content: center;', hc4: 'Use a ul tag with three li tags inside.', hc5: 'padding: 20px; and border: 2px solid black;', hc6: 'Use <input type="email" placeholder="..."> and <button>Join</button>.'
};
const today = () => new Date().toLocaleDateString('en-CA');
const ago = n => new Date(Date.now() - n * 864e5).toLocaleDateString('en-CA');
let streak = load('streak', { last: '', count: 0, best: 0, days: [] }), earned = load('badges', {});
const curStreak = () => (streak.last === today() || streak.last === ago(1)) ? streak.count : 0;
function bump() {
    const t = today(); if (streak.last === t) return;
    streak.count = streak.last === ago(1) ? streak.count + 1 : 1; streak.last = t;
    streak.best = Math.max(streak.best || 0, streak.count); streak.days = [...streak.days.filter(d => d !== t), t].slice(-60); save('streak', streak);
}
const BADGES = [['first', 'First spark', 'Complete your first lesson', s => s.n >= 1], ['ten', 'Getting warm', 'Complete 10 lessons', s => s.n >= 10], ['fifty', 'Half a hundred', 'Complete 50 lessons', s => s.n >= 50], ['s3', 'On a roll', 'Reach a 3-day streak', s => s.best >= 3], ['s7', 'Week of code', 'Reach a 7-day streak', s => s.best >= 7], ['code', 'Test passer', 'Pass 10 coding exercises', s => s.code >= 10], ['poly', 'Polyglot', 'Complete lessons in 5 different tracks', s => s.tracks >= 5], ['full', 'Track finisher', 'Complete every lesson in one track', s => s.full >= 1]];
function stats() {
    const per = TRACKS.map(t => t.paths.flatMap(p => p.lessons)), all = per.flat(), isCode = l => l.tests || l.web || l.sql || l.lua;
    return { n: all.filter(l => done[l.id]).length, tracks: per.filter(a => a.some(l => done[l.id])).length, full: per.filter(a => a.every(l => done[l.id])).length, code: all.filter(l => done[l.id] && isCode(l)).length, best: streak.best || 0 };
}
function toast(m) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 3500) }
function checkBadges() { const s = stats(); BADGES.forEach(([id, name, , f]) => { if (!earned[id] && f(s)) { earned[id] = today(); save('badges', earned); toast('Badge earned: ' + name) } }) }
const updateHeader = () => { $('#hstreak').textContent = curStreak() + '-day streak' };
function renderProgress() {
    const s = stats();
    $('#pstats').innerHTML = [[curStreak(), 'day streak'], [streak.best || 0, 'best streak'], [s.n, 'lessons done'], [Object.keys(earned).length + '/' + BADGES.length, 'badges']].map(([b, l]) => '<div class="stat"><b>' + b + '</b><span>' + l + '</span></div>').join('');
    let d = ''; for (let i = 13; i >= 0; i--) { const x = ago(i); d += '<i class="day' + (streak.days.includes(x) ? ' on' : '') + '" title="' + x + '"></i>' }
    $('#pdays').innerHTML = d;
    $('#badges').innerHTML = BADGES.map(([id, n, ds]) => '<div class="badge ' + (earned[id] ? 'on' : 'off') + '"><b>' + n + '</b><span>' + ds + '</span></div>').join('');
    $('#pbars').innerHTML = TRACKS.map(t => {
        const ls = t.paths.flatMap(p => p.lessons), k = ls.filter(l => done[l.id]).length;
        return '<div class="prow"><i style="background:' + (COLORS[t.name] || '#888') + '"></i><span>' + t.name + '</span><u><s style="width:' + (100 * k / ls.length) + '%"></s></u><em>' + k + '/' + ls.length + '</em></div>'
    }).join('');
}
document.querySelector('[data-tab=progress]').addEventListener('click', renderProgress);
let cur = null;
function renderTree() {
    const t = $('#tree'); t.innerHTML = '';
    TRACKS.forEach(tr => {
        const ls = tr.paths.flatMap(p => p.lessons), d = ls.filter(l => done[l.id]).length;
        const det = document.createElement('details'); det.open = openT.has(tr.name);
        det.ontoggle = () => det.open ? openT.add(tr.name) : openT.delete(tr.name);
        const sm = document.createElement('summary'); sm.innerHTML = '<i></i><span></span><em></em><u><s></s></u>';
        sm.querySelector('i').style.background = COLORS[tr.name] || '#888';
        sm.querySelector('span').textContent = tr.name; sm.querySelector('em').textContent = d + '/' + ls.length;
        sm.querySelector('s').style.width = (100 * d / ls.length) + '%'; det.appendChild(sm);
        tr.paths.forEach(p => {
            const h = document.createElement('h4'); h.textContent = p.name; det.appendChild(h);
            p.lessons.forEach(l => {
                const b = document.createElement('button'); b.textContent = l.title;
                if (done[l.id]) b.classList.add('done'); if (cur && cur.id === l.id) b.classList.add('cur');
                b.onclick = () => openLesson(l); det.appendChild(b)
            });
        });
        t.appendChild(det);
    });
    updateHeader(); const all = ALL(); $('#total').textContent = all.filter(x => done[x.l.id]).length + ' of ' + all.length + ' lessons done';
}
function finish(l) { const first = !done[l.id]; done[l.id] = true; save('done', done); if (first) { bump(); checkBadges() } renderTree(); renderProgress() }
function openLesson(l) {
    cur = l; const all = ALL(), i = all.findIndex(x => x.l === l), { t, p } = all[i]; openT.add(t.name);
    const a = $('#lesson');
    a.innerHTML = '<div class="crumb"><span class="chip"></span><span class="mute"></span></div><h2></h2><p class="lead"></p><pre></pre><div id="act"></div><div class="nav"><button id="prev">Previous</button><button id="next">Next lesson</button></div>';
    const chip = a.querySelector('.chip'); chip.textContent = t.name; chip.style.background = COLORS[t.name] || '#888';
    a.querySelector('.mute').textContent = p.name; a.querySelector('h2').textContent = l.title;
    a.querySelector('.lead').textContent = l.text; a.querySelector('pre').textContent = l.ex;
    const pv = $('#prev'), nx = $('#next'); pv.disabled = i === 0; nx.disabled = i === all.length - 1;
    pv.onclick = () => openLesson(all[i - 1].l); nx.onclick = () => openLesson(all[i + 1].l);
    const act = $('#act'); (l.tests || l.web || l.sql || l.lua) ? editor(l, act) : quiz(l, act);
    renderTree(); window.scrollTo({ top: 0 });
}
function quiz(l, act) {
    act.innerHTML = '<p class="task"><b></b></p><div class="opts"></div><p class="res"></p>';
    act.querySelector('b').textContent = l.q;
    l.opts.forEach((o, i) => {
        const b = document.createElement('button'); b.className = 'opt'; b.textContent = o;
        b.onclick = () => {
            const r = act.querySelector('.res');
            if (i === l.a) { r.innerHTML = '<span class="ok">Correct. Lesson complete.</span>'; finish(l) }
            else r.innerHTML = '<span class="bad">Not quite. Reread the example and try again.</span>'
        };
        act.querySelector('.opts').appendChild(b)
    });
}
function editor(l, act) {
    const web = !!l.web;
    act.innerHTML = '<p class="task"></p><textarea class="code" rows="' + (web ? 10 : 9) + '" spellcheck="false"></textarea><div class="bar"><button class="primary">' + (web ? 'Check my work' : l.fn ? 'Run tests' : 'Run') + '</button><button class="ghost">Reset</button><button class="ghost hint">Hint</button><span class="mute">Ctrl+Enter to run</span></div><p class="hintbox" hidden></p><div class="box"></div>' + (web ? '<iframe class="prev" sandbox="allow-same-origin" title="Preview"></iframe>' : '');
    act.querySelector('.task').textContent = l.task || 'Challenge: write ' + l.fn + '.';
    const ta = act.querySelector('textarea'), out = act.querySelector('.box'), fr = act.querySelector('iframe');
    ta.value = load('code_' + l.id, l.start); if (fr) { fr.srcdoc = ta.value; ta.addEventListener('input', () => fr.srcdoc = ta.value) }
    act.querySelector('.ghost').onclick = () => { ta.value = l.start; save('code_' + l.id, l.start); if (fr) fr.srcdoc = l.start; out.innerHTML = '' };
    act.querySelector('.hint').onclick = () => { const h = act.querySelector('.hintbox'); h.hidden = false; h.textContent = 'Hint: ' + (HINTS[l.id] || 'Break the task into small steps and reread the example.') };
    act.querySelector('.primary').onclick = async () => {
        save('code_' + l.id, ta.value); out.textContent = (l.py || l.sql || l.lua) ? 'Loading (the first run takes a few seconds)...' : '';
        let r; try { r = l.web ? await runWeb(l, ta.value, fr) : l.sql ? await runSql(l, ta.value) : l.lua ? await runLua(l, ta.value) : await runFn(l, ta.value) }
        catch (e) { out.innerHTML = '<span class="bad">' + esc(String(e.message || e)) + '</span>'; return }
        out.innerHTML = r.lines.map(([ok, txt]) => '<div><span class="' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'PASS' : 'FAIL') + '</span> ' + esc(txt) + '</div>').join('') + (r.extra || '');
        if (r.lines.every(x => x[0])) { out.insertAdjacentHTML('beforeend', '<div class="win">All checks passed. Lesson complete.</div>'); finish(l) }
    };
}
async function runFn(l, code) {
    const f = l.py ? await pyFn(code, l.fn) : new Function(code + '\nreturn ' + l.fn + ';')();
    return {
        lines: l.tests.map(([args, exp]) => {
            let got; try { got = f(...args) } catch (e) { got = 'Error: ' + e.message }
            const A = args.map(x => JSON.stringify(x)).join(', ');
            return [JSON.stringify(got) === JSON.stringify(exp), l.fn + '(' + A + ') expected ' + JSON.stringify(exp) + ', got ' + JSON.stringify(got)]
        })
    };
}
async function runWeb(l, code, fr) {
    await new Promise(r => { fr.onload = r; fr.srcdoc = code });
    const d = fr.contentDocument, w = fr.contentWindow;
    return { lines: l.checks.map(([label, fn]) => { let ok = false; try { ok = !!fn(d, w) } catch { } return [ok, label] }) };
}
const loadScript = (src, key) => window[key] || (window[key] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => { window[key] = null; rej(new Error('Could not load the runner. Check your internet connection.')) }; document.head.appendChild(s) }));
const SQLJS = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/';
async function runSql(l, code) {
    await loadScript(SQLJS + 'sql-wasm.js', '_sqlP');
    const SQL = await initSqlJs({ locateFile: f => SQLJS + f }), db = new SQL.Database();
    try {
        db.run(l.setup); const r = db.exec(code), last = r[r.length - 1], got = last ? last.values : [];
        const ok = JSON.stringify(got) === JSON.stringify(l.expect);
        const tbl = last ? '<table><tr>' + last.columns.map(c => '<th>' + esc(c) + '</th>').join('') + '</tr>' + got.map(row => '<tr>' + row.map(c => '<td>' + esc(String(c)) + '</td>').join('') + '</tr>').join('') + '</table>' : '';
        return { lines: [[ok, ok ? 'Your query returned the expected rows.' : 'Expected ' + JSON.stringify(l.expect) + ', got ' + JSON.stringify(got)]], extra: tbl };
    } finally { db.close() }
}
async function runLua(l, code) {
    await loadScript('https://cdnjs.cloudflare.com/ajax/libs/fengari-web/0.1.4/fengari-web.min.js', '_luaP');
    const { lua, lauxlib, lualib, to_luastring, to_jsstring } = window.fengari, L = lauxlib.luaL_newstate(); lualib.luaL_openlibs(L);
    const src = "local __o={}\nlocal function print(...) local t={} for i=1,select('#',...) do t[#t+1]=tostring((select(i,...))) end __o[#__o+1]=table.concat(t,'\\t') end\n" + code + "\nreturn table.concat(__o,'\\n')";
    const st = lauxlib.luaL_dostring(L, to_luastring(src)), msg = to_jsstring(lua.lua_tostring(L, -1)) || '';
    if (st !== 0) throw new Error(msg);
    const ok = msg.trim() === l.expect;
    return { lines: [[ok, ok ? 'Output matches.' : 'Expected output ' + JSON.stringify(l.expect) + ', got ' + JSON.stringify(msg)]], extra: '<pre>' + esc(msg) + '</pre>' };
}
document.addEventListener('keydown', e => {
    const t = e.target; if (!t.classList || !t.classList.contains('code')) return;
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); t.setRangeText('  ', t.selectionStart, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input')) }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) t.closest('#act')?.querySelector('.primary')?.click();
});

/* ---------- PLAYGROUND ---------- */
const doc = () => '<!DOCTYPE html><html><head><style>' + $('#pc').value + '</style></head><body>' + $('#ph').value + '<script>' + $('#pj').value + '<\/script></body></html>';
const run = () => $('#pout').srcdoc = doc();
$('#prun').onclick = run;
let t;['#ph', '#pc', '#pj'].forEach(s => $(s).oninput = () => { clearTimeout(t); t = setTimeout(run, 500) });
$('#psave').onclick = () => save('play', { h: $('#ph').value, c: $('#pc').value, j: $('#pj').value });
$('#pload').onclick = () => { const p = load('play'); if (!p) return alert('Nothing saved yet.'); $('#ph').value = p.h; $('#pc').value = p.c; $('#pj').value = p.j; run() };
$('#pdl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([doc()], { type: 'text/html' })); a.download = 'project.html'; a.click() };
run();

/* ---------- SNIPPETS ---------- */
let snips = load('snips', []);
function renderSnips() {
    const q = $('#ssearch').value.toLowerCase(); $('#slist').innerHTML = '';
    snips.filter(s => (s.name + s.lang + s.code).toLowerCase().includes(q)).forEach(s => {
        const d = document.createElement('div'); d.className = 'snip';
        d.innerHTML = '<header><b></b><span class="mute"></span><button>Copy</button><button>Delete</button></header><pre></pre>';
        d.querySelector('b').textContent = s.name; d.querySelector('span').textContent = s.lang; d.querySelector('pre').textContent = s.code;
        const [c, x] = d.querySelectorAll('button');
        c.onclick = () => { navigator.clipboard.writeText(s.code); c.textContent = 'Copied' };
        x.onclick = () => { if (confirm('Delete ' + s.name + '?')) { snips = snips.filter(y => y !== s); save('snips', snips); renderSnips() } };
        $('#slist').appendChild(d);
    });
    if (!$('#slist').children.length) $('#slist').innerHTML = '<p class="mute">No snippets yet. Save one above.</p>';
}
$('#sadd').onclick = () => {
    if (!$('#sname').value.trim() || !$('#scode').value.trim()) return alert('Add a title and some code.');
    snips.unshift({ name: $('#sname').value, lang: $('#slang').value, code: $('#scode').value });
    save('snips', snips);['#sname', '#slang', '#scode'].forEach(s => $(s).value = ''); renderSnips();
};
$('#ssearch').oninput = renderSnips; renderSnips();

/* ---------- REGEX ---------- */
function rx() {
    const p = $('#rp').value, txt = $('#rt').value, out = $('#rout'), info = $('#rinfo');
    if (!p) { out.innerHTML = esc(txt); info.textContent = ''; return }
    let re; try { re = new RegExp(p, $('#rf').value.includes('g') ? $('#rf').value : $('#rf').value + 'g') } catch (e) { out.textContent = txt; info.textContent = 'Invalid pattern: ' + e.message; return }
    let html = '', last = 0, n = 0;
    for (const m of txt.matchAll(re)) {
        if (!m[0]) { continue } n++;
        html += esc(txt.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>'; last = m.index + m[0].length;
    }
    out.innerHTML = html + esc(txt.slice(last)); info.textContent = n + ' match' + (n === 1 ? '' : 'es');
}
['#rp', '#rf', '#rt'].forEach(s => $(s).oninput = rx); rx();

/* ---------- TOOLS ---------- */
$('#jfmt').onclick = () => { try { $('#jout').value = JSON.stringify(JSON.parse($('#jin').value), null, 2) } catch (e) { $('#jout').value = 'Invalid JSON: ' + e.message } };
$('#jmin').onclick = () => { try { $('#jout').value = JSON.stringify(JSON.parse($('#jin').value)) } catch (e) { $('#jout').value = 'Invalid JSON: ' + e.message } };
$('#benc').onclick = () => $('#bout').value = btoa(unescape(encodeURIComponent($('#bin').value)));
$('#bdec').onclick = () => { try { $('#bout').value = decodeURIComponent(escape(atob($('#bin').value))) } catch { $('#bout').value = 'Not valid Base64.' } };
function num() {
    const n = parseInt($('#nin').value, +$('#nbase').value);
    $('#nout').textContent = isNaN(n) ? 'Enter a valid number for the chosen base.' : 'Decimal ' + n + '\nHex ' + n.toString(16).toUpperCase() + '\nBinary ' + n.toString(2);
}
$('#nin').oninput = num; $('#nbase').onchange = num;
function ts() { const v = +$('#tin').value; $('#tout').textContent = $('#tin').value ? new Date(v * 1000).toString() : '' }
$('#tin').oninput = ts; $('#tnow').onclick = () => { $('#tin').value = Math.floor(Date.now() / 1000); ts() };
function col() { const h = $('#cin').value; $('#cout').textContent = h + '\nrgb(' + [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)).join(', ') + ')' }
$('#cin').oninput = col; col();
renderTree(); renderProgress();
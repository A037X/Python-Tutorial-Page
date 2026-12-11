document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const contentArea = document.getElementById('content-area');

    const tutorials = {
        'intro': {
            title: 'Introduction to Python',
            content: `
                <p>Python is a versatile, high-level programming language praised for its readable syntax that mimics English. It supports multiple programming paradigms, including procedural, object-oriented, and functional programming. Because of its vast standard library and community support, it is widely used for web development, data science, automation, and artificial intelligence.</p>
                <div class="example-container">
                    <div class="code-header">Hello, World! Example</div>
                    <pre><code class="language-python"><span class="hljs-keyword">print</span>(<span class="hljs-string">"Hello, World!"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output highlight">Hello, World!</pre>
                    </div>
                </div>
            `
        },
        'variables': {
            title: 'Variables',
            content: `
                <p>Variables serve as named containers for storing data values in memory. Unlike static languages, Python has no command for declaring a variable; it is initialized the moment you first assign a value to it. Its dynamic typing allows you to change data types after setting them.</p>
                <div class="example-container">
                    <div class="code-header">Dynamic Typing Example</div>
                    <pre><code class="language-python">x = <span class="hljs-number">5</span>            <span class="hljs-comment"># x is an int</span>\nx = <span class="hljs-string">"Python"</span>      <span class="hljs-comment"># x changes to str</span>\n\ny = <span class="hljs-string">"Data"</span>\n\n<span class="hljs-keyword">print</span>(x)\n<span class="hljs-keyword">print</span>(y)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Python\nData</pre>
                    </div>
                </div>
            `
        },
        'datatypes': {
            title: 'Data Types',
            content: `
                <p>Python provides several standard data types to categorize data efficiently. Understanding these type categories—like Text (<code>str</code>), Numeric (<code>int</code>, <code>float</code>), Sequence (<code>list</code>, <code>tuple</code>), Mapping (<code>dict</code>), Set (<code>set</code>), and Boolean (<code>bool</code>)—is fundamental for data manipulation.</p>
                <div class="example-container">
                    <div class="code-header">Data Type Introspection</div>
                    <pre><code class="language-python">item_name = <span class="hljs-string">"Microphone"</span>\nquantity = <span class="hljs-number">100</span>\nrating = <span class="hljs-number">4.75</span>\n\n<span class="hljs-keyword">print</span>(<span class="hljs-keyword">type</span>(item_name))\n<span class="hljs-keyword">print</span>(<span class="hljs-keyword">type</span>(quantity))\n<span class="hljs-keyword">print</span>(<span class="hljs-keyword">type</span>(rating))</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">
&lt;class 'str'&gt;
&lt;class 'int'&gt;
&lt;class 'float'&gt;
                        </pre>
                    </div>
                </div>
            `
        },
        'conditionals': {
            title: 'Conditionals',
            content: `
                <p>Conditional control structures direct the program execution flow based on logical assertions. The keywords <code>if</code>, <code>elif</code>, and <code>else</code> allow the program to respond differently to varying input values. Indentation is crucial as it defines code blocks.</p>
                <div class="example-container">
                    <div class="code-header">Logical Branching</div>
                    <pre><code class="language-python">score = <span class="hljs-number">85</span>\n\n<span class="hljs-keyword">if</span> score >= <span class="hljs-number">90</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Grade: A"</span>)\n<span class="hljs-keyword">elif</span> score >= <span class="hljs-number">80</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Grade: B"</span>)\n<span class="hljs-keyword">else</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Grade: C"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Grade: B</pre>
                    </div>
                </div>
            `
        },
        'lists': {
            title: 'Lists',
            content: `
                <p>Lists act as ordered, mutable collections of items. They allow duplicate elements and can contain mixed data types. Access elements via zero-based indexing, and manipulate them using methods like <code>append()</code>, <code>remove()</code>, and <code>sort()</code>.</p>
                <div class="example-container">
                    <div class="code-header">Mutable List Operations</div>
                    <pre><code class="language-python">inventory = [<span class="hljs-string">"laptop"</span>, <span class="hljs-string">"mouse"</span>]\ninventory.append(<span class="hljs-string">"keyboard"</span>)\ninventory[<span class="hljs-number">1</span>] = <span class="hljs-string">"trackpad"</span>\n\n<span class="hljs-keyword">print</span>(inventory)\n<span class="hljs-keyword">print</span>(<span class="hljs-number">"List length:"</span>, <span class="hljs-keyword">len</span>(inventory))</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">['laptop', 'trackpad', 'keyboard']\nList length: 3</pre>
                    </div>
                </div>
            `
        },
        'loops': {
            title: 'Loops',
            content: `
                <p>Loops eliminate redundant code by repeatedly executing blocks. Use <code>for</code> to iterate through sequences (lists, strings, ranges) or <code>while</code> to continue iterating as long as a specified condition remains true.</p>
                <div class="example-container">
                    <div class="code-header">Range and Iteration</div>
                    <pre><code class="language-python"><span class="hljs-keyword">print</span>(<span class="hljs-string">"Counting:"</span>)\n<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> <span class="hljs-keyword">range</span>(<span class="hljs-number">1</span>, <span class="hljs-number">4</span>):\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Iteration"</span>, i)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Counting:\nIteration 1\nIteration 2\nIteration 3</pre>
                    </div>
                </div>
            `
        },
        'functions': {
            title: 'Functions',
            content: `
                <p>Functions are self-contained blocks designed to perform a specific task. They enhance code modularity and reusability. You define functions with the <code>def</code> keyword, accept arguments, and return results using the <code>return</code> keyword.</p>
                <div class="example-container">
                    <div class="code-header">Function Definition and Call</div>
                    <pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title">calculate_area</span>(width: <span class="hljs-keyword">int</span>, height: <span class="hljs-keyword">int</span>) -> <span class="hljs-keyword">int</span>:\n    <span class="hljs-string">"""Calculates the area of a rectangle."""</span>\n    <span class="hljs-keyword">return</span> width * height\n\narea = calculate_area(<span class="hljs-number">10</span>, <span class="hljs-number">20</span>)\n<span class="hljs-keyword">print</span>(<span class="hljs-string">f"Area: {area}"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Area: 200</pre>
                    </div>
                </div>
            `
        },
        'dictionaries': {
            title: 'Dictionaries',
            content: `
                <p>Dictionaries store information in <code>key: value</code> pairs, functioning effectively like hash maps or associative arrays. They provide fast lookup times based on unique keys, allowing efficient data retrieval in a structured format.</p>
                <div class="example-container">
                    <div class="code-header">Key-Value Management</div>
                    <pre><code class="language-python">user = {\n    <span class="hljs-string">"id"</span>: <span class="hljs-number">101</span>,\n    <span class="hljs-string">"name"</span>: <span class="hljs-string">"Admin"</span>,\n    <span class="hljs-string">"roles"</span>: [<span class="hljs-string">"read"</span>, <span class="hljs-string">"write"</span>]\n}\n\n<span class="hljs-keyword">print</span>(user[<span class="hljs-string">"name"</span>])\nuser[<span class="hljs-string">"active"</span>] = <span class="hljs-keyword">True</span>\n<span class="hljs-keyword">print</span>(user.keys())</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Admin\ndict_keys(['id', 'name', 'roles', 'active'])</pre>
                    </div>
                </div>
            `
        },
        'classes': {
            title: 'Classes and Objects',
            content: `
                <p>Object-Oriented Programming (OOP) allows modeling real-world concepts. Classes are blueprints, and objects are instances of those blueprints. Use the <code>__init__</code> method (constructor) to initialize object attributes and define custom methods to define object behaviors.</p>
                <div class="example-container">
                    <div class="code-header">Simple Class Model</div>
                    <pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title">Vehicle</span>:\n    <span class="hljs-keyword">def</span> <span class="hljs-title">__init__</span>(self, make, model):\n        self.make = make\n        self.model = model\n\n    <span class="hljs-keyword">def</span> <span class="hljs-title">display</span>(self):\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">f"Vehicle: {self.make} {self.model}"</span>)\n\ncar1 = Vehicle(<span class="hljs-string">"Toyota"</span>, <span class="hljs-string">"Corolla"</span>)\ncar1.display()</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Vehicle: Toyota Corolla</pre>
                    </div>
                </div>
            `
        },
        'modules': {
            title: 'Modules',
            content: `
                <p>Modules are Python files containing definitions and code, helping organize large projects. You incorporate specific features into your code using the <code>import</code> statement, accessing either Python\'s built-in standard library or external third-party libraries.</p>
                <div class="example-container">
                    <div class="code-header">Standard Library Modules</div>
                    <pre><code class="language-python"><span class="hljs-keyword">import</span> random\n<span class="hljs-keyword">from</span> datetime <span class="hljs-keyword">import</span> datetime\n\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Random Number:"</span>, random.randint(<span class="hljs-number">1</span>, <span class="hljs-number">10</span>))\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Current Year:"</span>, datetime.now().year)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Random Number: 7\nCurrent Year: 2026</pre>
                    </div>
                </div>
            `
        },
        'exceptionhandling': {
            title: 'Exception Handling',
            content: `
                <p>Exceptions represent critical runtime errors that halt execution. Robust applications employ <code>try</code>, <code>except</code>, <code>else</code>, and <code>finally</code> blocks to intercept errors gracefully, execute cleanup logic, and prevent catastrophic failures.</p>
                <div class="example-container">
                    <div class="code-header">Defensive Programming</div>
                    <pre><code class="language-python"><span class="hljs-keyword">try</span>:\n    num = <span class="hljs-keyword">int</span>(<span class="hljs-string">"invalid"</span>)\n<span class="hljs-keyword">except</span> <span class="hljs-title">ValueError</span> <span class="hljs-keyword">as</span> e:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">f"Error caught: {e}"</span>)\n\n<span class="hljs-keyword">finally</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Attempt complete."</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Error caught: invalid literal for int() with base 10: 'invalid'\nAttempt complete.</pre>
                    </div>
                </div>
            `
        },
        'fileio': {
            title: 'File I/O',
            content: `
                <p>Reading from and writing to files is essential for data persistence. Using the <code>with</code> statement is best practice because it defines a context manager that ensures files are closed automatically, even if errors occur, preventing potential data corruption or resource leaks.</p>
                <div class="example-container">
                    <div class="code-header">Safe File Management</div>
                    <pre><code class="language-python">data_to_save = <span class="hljs-string">"Sample Data"</span>\n\n<span class="hljs-comment"># Writing data</span>\n<span class="hljs-keyword">with</span> <span class="hljs-keyword">open</span>(<span class="hljs-string">'output.txt'</span>, <span class="hljs-string">'w'</span>) <span class="hljs-keyword">as</span> f:\n    f.write(data_to_save)\n\n<span class="hljs-comment"># Reading data</span>\n<span class="hljs-keyword">with</span> <span class="hljs-keyword">open</span>(<span class="hljs-string">'output.txt'</span>, <span class="hljs-string">'r'</span>) <span class="hljs-keyword">as</span> f:\n    content = f.read()\n    <span class="hljs-keyword">print</span>(content)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Sample Data</pre>
                    </div>
                </div>
            `
        },
        'listcomprehensions': {
            title: 'List Comprehensions',
            content: `
                <p>List comprehensions provide a concise syntax to construct new lists from existing iterables. They offer higher performance and better readability than equivalent <code>for</code> loops, often combined with conditional filtering.</p>
                <div class="example-container">
                    <div class="code-header">Concise Data Transformation</div>
                    <pre><code class="language-python">numbers = [<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>, <span class="hljs-number">6</span>]\n\n<span class="hljs-comment"># Generate squares of even numbers ONLY</span>\neven_squares = [x*x <span class="hljs-keyword">for</span> x <span class="hljs-keyword">in</span> numbers <span class="hljs-keyword">if</span> x % <span class="hljs-number">2</span> == <span class="hljs-number">0</span>]\n<span class="hljs-keyword">print</span>(even_squares)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">[4, 16, 36]</pre>
                    </div>
                </div>
            `
        },
        'decorators': {
            title: 'Decorators',
            content: `
                <p>Decorators apply metaprogramming by dynamically modifying or enhancing the behavior of functions or methods without directly changing their source code. Use the <code>@decorator_name</code> syntax to apply common functionality like logging, caching, or authentication.</p>
                <div class="example-container">
                    <div class="code-header">Function Enhancement</div>
                    <pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title">log_call</span>(func):\n    <span class="hljs-keyword">def</span> <span class="hljs-title">wrapper</span>(*args, **kwargs):\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">f"Calling: {func.__name__}"</span>)\n        <span class="hljs-keyword">return</span> func(*args, **kwargs)\n    <span class="hljs-keyword">return</span> wrapper\n\n<span class="hljs-meta">@log_call</span>\n<span class="hljs-keyword">def</span> <span class="hljs-title">process_data</span>():\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Processing..."</span>)\n\nprocess_data()</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Calling: process_data\nProcessing...</pre>
                    </div>
                </div>
            `
        },
        'generators': {
            title: 'Generators',
            content: `
                <p>Generators are special functions that return lazy iterables. Instead of returning a full list simultaneously (consuming mass memory), they yield values dynamically using the <code>yield</code> keyword, producing each item only upon request.</p>
                <div class="example-container">
                    <div class="code-header">Memory Efficient Streaming</div>
                    <pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title">count_down</span>(num):\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Starting counter..."</span>)\n    <span class="hljs-keyword">while</span> num > <span class="hljs-number">0</span>:\n        <span class="hljs-keyword">yield</span> num\n        num -= <span class="hljs-number">1</span>\n\n<span class="hljs-keyword">for</span> val <span class="hljs-keyword">in</span> count_down(<span class="hljs-number">3</span>):\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Got:"</span>, val)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Starting counter...\nGot: 3\nGot: 2\nGot: 1</pre>
                    </div>
                </div>
            `
        },
        'asyncawait': {
            title: 'Async / Await',
            content: `
                <p>The <code>async</code> and <code>await</code> keywords allow writing concurrent, non-blocking code using the <code>asyncio</code> library. This is crucial for I/O-bound tasks, like network requests, permitting the program to handle other tasks while waiting for responses.</p>
                <div class="example-container">
                    <div class="code-header">Concurrent Programming</div>
                    <pre><code class="language-python"><span class="hljs-keyword">import</span> asyncio\n\n<span class="hljs-keyword">async</span> <span class="hljs-keyword">def</span> <span class="hljs-title">fetch_data</span>():\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Fetching..."</span>)\n    <span class="hljs-keyword">await</span> asyncio.sleep(<span class="hljs-number">1</span>)  <span class="hljs-comment"># Simulate I/O work</span>\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Done."</span>)\n\n<span class="hljs-comment"># In a real app: asyncio.run(fetch_data())</span>\n<span class="hljs-comment"># Output simulates running the coroutine</span>\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Start"</span>)\n<span class="hljs-comment"># simulated execution...</span>\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Fetching..."</span>)\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Done."</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Start\nFetching...\nDone.</pre>
                    </div>
                </div>
            `
        },
        'virtualenvironments': {
            title: 'Virtual Environments',
            content: `
                <p>Virtual environments isolate package dependencies for different projects. This prevents conflicts between project requirements. Using <code>venv</code> creates a directory containing python binaries and standard libraries for specific isolation.</p>
                <div class="example-container">
                    <div class="code-header">Isolation Workflow Commands</div>
                    <pre><code class="language-bash"><span class="hljs-comment"># Create environment</span>\npython -m venv myenv\n\n<span class="hljs-comment"># Activate (depends on user context)</span>\n<span class="hljs-built_in">source</span> myenv/bin/activate\n\n<span class="hljs-comment"># Install a package</span>\npip install requests</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Successfully installed requests-2.31.0</pre>
                    </div>
                </div>
            `
        },
        'testing': {
            title: 'Testing',
            content: `
                <p>Testing ensures code operates as intended. The standard library <code>unittest</code> module, or the community standard <code>pytest</code>, helps write automated checks. Good tests act as executable logic documentation and provide stability.</p>
                <div class="example-container">
                    <div class="code-header">Basic Unit Test</div>
                    <pre><code class="language-python"><span class="hljs-keyword">import</span> unittest\n\n<span class="hljs-keyword">def</span> <span class="hljs-title">add</span>(a, b): <span class="hljs-keyword">return</span> a + b\n\n<span class="hljs-keyword">class</span> <span class="hljs-title">TestMath</span>(unittest.TestCase):\n    <span class="hljs-keyword">def</span> <span class="hljs-title">test_add</span>(self):\n        self.assertEqual(add(<span class="hljs-number">2</span>, <span class="hljs-number">2</span>), <span class="hljs-number">4</span>)\n\n<span class="hljs-comment"># Running tests in practice: python -m unittest test_file.py</span></code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Ran 1 test in 0.001s\n\nOK</pre>
                    </div>
                </div>
            `
        }
    };

    /**
     * Loads dynamic HTML content into the main content area based on tutorial ID.
     * @param {string} id - The key ID for the tutorial.
     */
    function loadTutorial(id) {
        const tutorial = tutorials[id];
        if (tutorial) {
            contentArea.innerHTML = `
                <div class="content-wrapper">
                    <h2>${tutorial.title}</h2>
                    <hr class="header-divider">
                    ${tutorial.content}
                </div>
            `;
            // Add event listeners to newly created run buttons
            const runButtons = contentArea.querySelectorAll('.run-btn');
            runButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const resultBox = e.target.nextElementSibling;
                    // Properly toggle '.visible' class for CSS transition
                    if (resultBox) {
                        resultBox.classList.toggle('visible');
                    }
                });
            });
        }
    }

    // Navigation Initialization
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tutorialId = e.currentTarget.getAttribute('data-topic');
            loadTutorial(tutorialId);
            
            // Manage active navigation link state
            navLinks.forEach(nl => nl.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });

    // Default: Load starting tutorial section
    loadTutorial('intro');
});
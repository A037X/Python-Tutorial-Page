document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const contentArea = document.getElementById('content-area');

    const tutorials = {
        'intro': {
            title: 'Introduction to Python',
            content: `
                <p>Python is a versatile, high-level programming language praised for its readable syntax that mimics English. It supports multiple programming paradigms, including procedural, object-oriented, and functional programming. Because of its vast standard library and community support, it is widely used for web development, data science, automation, and artificial intelligence.</p>
                
                <table class="visual-table">
                    <caption>Key Characteristics</caption>
                    <thead>
                        <tr>
                            <th>Feature</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Readable</td>
                            <td>Syntax closely resembles natural language.</td>
                        </tr>
                        <tr>
                            <td>Dynamic</td>
                            <td>Automatic memory management and dynamic typing.</td>
                        </tr>
                        <tr>
                            <td>Interpreted</td>
                            <td>Code is executed line by line, aiding deployment.</td>
                        </tr>
                    </tbody>
                </table>

                <div class="example-container">
                    <div class="code-header">Hello, World! Example</div>
                    <pre><code class="language-python"><span class="hljs-keyword">print</span>(<span class="hljs-string">"Hello, World!"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output highlight">Hello, World!</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Simple Arithmetic</div>
                    <pre><code class="language-python"><span class="hljs-keyword">print</span>(<span class="hljs-number">5</span> + <span class="hljs-number">10</span>)\n<span class="hljs-keyword">print</span>(<span class="hljs-number">2</span> * <span class="hljs-number">3</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">15\n6</pre>
                    </div>
                </div>
            `
        },
        'variables': {
            title: 'Variables',
            content: `
                <p>Variables serve as named containers for storing data values in memory. Unlike static languages, Python has no command for declaring a variable; it is initialized the moment you first assign a value to it. Its dynamic typing allows you to change data types after setting them.</p>

                <table class="visual-table">
                    <caption>Naming Rules & Conventions</caption>
                    <thead>
                        <tr>
                            <th>Condition</th>
                            <th>Rule</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Allowed</td>
                            <td>Letters (A-z), digits (0-9), underscores (_)</td>
                        </tr>
                        <tr>
                            <td>Forbidden</td>
                            <td>Starting with digit, spaces, keywords</td>
                        </tr>
                        <tr>
                            <td>Convention</td>
                            <td>Use <code>snake_case</code> for readability (e.g., <code>user_data</code>)</td>
                        </tr>
                    </tbody>
                </table>

                <div class="example-container">
                    <div class="code-header">Dynamic Typing Example</div>
                    <pre><code class="language-python">x = <span class="hljs-number">5</span>            <span class="hljs-comment"># x is an int</span>\nx = <span class="hljs-string">"Python"</span>      <span class="hljs-comment"># x changes to str</span>\n\ny = <span class="hljs-string">"Data"</span>\n\n<span class="hljs-keyword">print</span>(x)\n<span class="hljs-keyword">print</span>(y)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Python\nData</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Formatted Strings (f-strings)</div>
                    <pre><code class="language-python">first_name = <span class="hljs-string">"Jane"</span>\nage = <span class="hljs-number">28</span>\n\n<span class="hljs-comment"># Use f-strings for concise content insertion</span>\nmessage = <span class="hljs-string">f"{first_name} is {age} years old."</span>\n<span class="hljs-keyword">print</span>(message)\n\n<span class="hljs-comment"> # Expressions inside f-strings</span>\n<span class="hljs-keyword">print</span>(<span class="hljs-string">f"In 5 years, {first_name} will be {age + 5}."</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Jane is 28 years old.\nIn 5 years, Jane will be 33.</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Practical: Swapping Values</div>
                    <pre><code class="language-python">a = <span class="hljs-number">10</span>\nb = <span class="hljs-number">20</span>\n<span class="hljs-keyword">print</span>(<span class="hljs-string">f"Before: a={a}, b={b}"</span>)\n\n<span class="hljs-comment"># Pythonic way to swap</span>\na, b = b, a\n\n<span class="hljs-keyword">print</span>(<span class="hljs-string">f"After:  a={a}, b={b}"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Before: a=10, b=20\nAfter:  a=20, b=10</pre>
                    </div>
                </div>
            `
        },
        'datatypes': {
            title: 'Data Types',
            content: `
                <p>Python provides several standard data types to categorize data efficiently. Understanding these type categories—like Text (<code>str</code>), Numeric (<code>int</code>, <code>float</code>), Sequence (<code>list</code>, <code>tuple</code>), Mapping (<code>dict</code>), Set (<code>set</code>), and Boolean (<code>bool</code>)—is fundamental for data manipulation.</p>
                
                <table class="visual-table">
                    <caption>Common Types</caption>
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Keyword</th>
                            <th>Example</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Text</td>
                            <td><code>str</code></td>
                            <td><code>"Hello"</code></td>
                        </tr>
                        <tr>
                            <td>Integer</td>
                            <td><code>int</code></td>
                            <td><code>42</code></td>
                        </tr>
                        <tr>
                             <td>Float</td>
                             <td><code>float</code></td>
                             <td><code>3.14</code></td>
                        </tr>
                    </tbody>
                </table>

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

                <div class="example-container">
                    <div class="code-header">Type Conversion</div>
                    <pre><code class="language-python">num_str = <span class="hljs-string">"100"</span>\nnum_int = <span class="hljs-keyword">int</span>(num_str)\n\n<span class="hljs-keyword">print</span>(num_int + <span class="hljs-number">50</span>)\n<span class="hljs-keyword">print</span>(<span class="hljs-keyword">str</span>(num_int) + <span class="hljs-string">" units"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">150\n100 units</pre>
                    </div>
                </div>
            `
        },
        'conditionals': {
            title: 'Conditionals',
            content: `
                <p>Conditional control structures direct the program execution flow based on logical assertions. The keywords <code>if</code>, <code>elif</code>, and <code>else</code> allow the program to respond differently to varying input values. Indentation is crucial as it defines code blocks.</p>
                
                <pre class="ascii-diagram">
     Score > 90?
     /       \\
   Yes       No, 80-90?
   |         /        \\
 Grade A   Yes        No
           |          |
         Grade B    Grade C
                </pre>

                <div class="example-container">
                    <div class="code-header">Conditional Logic & Comparison</div>
                    <pre><code class="language-python">score = <span class="hljs-number">85</span>\n\n<span class="hljs-keyword">if</span> score >= <span class="hljs-number">90</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Grade: B"</span>)\n<span class="hljs-keyword">elif</span> score >= <span class="hljs-number">80</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Grade: B"</span>)\n<span class="hljs-keyword">else</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Grade: C"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Grade: B</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Complex Logical Operators</div>
                    <pre><code class="language-python">is_member = <span class="hljs-keyword">True</span>\npurchase_amount = <span class="hljs-number">150</span>\n\n<span class="hljs-comment"># Combine conditions with 'and', 'or', 'not'</span>\n<span class="hljs-keyword">if</span> is_member <span class="hljs-keyword">and</span> purchase_amount > <span class="hljs-number">100</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Eligible for 20% discount"</span>)\n<span class="hljs-keyword">elif</span> is_member <span class="hljs-keyword">or</span> purchase_amount > <span class="hljs-number">200</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Eligible for 10% discount"</span>)\n<span class="hljs-keyword">else</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Not eligible for discount"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Eligible for 20% discount</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Practical: Ternary Operator</div>
                    <pre><code class="language-python">age = <span class="hljs-number">17</span>\n<span class="hljs-comment"># result = value_if_true if condition else value_if_false</span>\nstatus = <span class="hljs-string">"Adult"</span> <span class="hljs-keyword">if</span> age >= <span class="hljs-number">18</span> <span class="hljs-keyword">else</span> <span class="hljs-string">"Minor"</span>\n<span class="hljs-keyword">print</span>(<span class="hljs-string">f"Age {age} is a {status}."</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Age 17 is a Minor.</pre>
                    </div>
                </div>
            `
        },
        'lists': {
            title: 'Lists',
            content: `
                <p>Lists act as ordered, mutable collections of items. They allow duplicate elements and can contain mixed data types. Access elements via zero-based indexing, and manipulate them using methods like <code>append()</code>, <code>remove()</code>, and <code>sort()</code>.</p>
                
                <pre class="ascii-diagram">
 Index:   0       1        2
      +---------+-------+----------+
 List:| ["lap"] |["mou"]|["keys"] |
      +---------+-------+----------+
 Index:  -3      -2       -1
                </pre>

                <div class="example-container">
                    <div class="code-header">Mutable List Operations</div>
                    <pre><code class="language-python">inventory = [<span class="hljs-string">"laptop"</span>, <span class="hljs-string">"mouse"</span>]\ninventory.append(<span class="hljs-string">"keyboard"</span>)\ninventory[<span class="hljs-number">1</span>] = <span class="hljs-string">"trackpad"</span>\n\n<span class="hljs-keyword">print</span>(inventory)\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"List length:"</span>, <span class="hljs-keyword">len</span>(inventory))</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">['laptop', 'trackpad', 'keyboard']\nList length: 3</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">List Removal Methods</div>
                    <pre><code class="language-python">fruits = [<span class="hljs-string">"apple"</span>, <span class="hljs-string">"banana"</span>, <span class="hljs-string">"cherry"</span>]\nfruits.remove(<span class="hljs-string">"banana"</span>)\npopped = fruits.pop(<span class="hljs-number">0</span>)\n\n<span class="hljs-keyword">print</span>(fruits)\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Popped:"</span>, popped)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">['cherry']\nPopped: apple</pre>
                    </div>
                </div>
            `
        },
        'loops': {
            title: 'Loops',
            content: `
                <p>Loops eliminate redundant code by repeatedly executing blocks. Use <code>for</code> to iterate through sequences (lists, strings, ranges) or <code>while</code> to continue iterating as long as a specified condition remains true.</p>
                
                <table class="visual-table">
                    <caption>Loop Comparison</caption>
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Best Used For</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>for</code></td>
                            <td>Iterating a known number of times or through collections.</td>
                        </tr>
                        <tr>
                            <td><code>while</code></td>
                            <td>Iterating until a condition changes.</td>
                        </tr>
                    </tbody>
                </table>

                <div class="example-container">
                    <div class="code-header">Looping through List</div>
                    <pre><code class="language-python">devices = [<span class="hljs-string">"Phone"</span>, <span class="hljs-string">"Laptop"</span>, <span class="hljs-string">"Tablet"</span>]\n<span class="hljs-keyword">for</span> device <span class="hljs-keyword">in</span> devices:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Device:"</span>, device)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Device: Phone\nDevice: Laptop\nDevice: Tablet</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Basic While Loop</div>
                    <pre><code class="language-python">count = <span class="hljs-number">3</span>\n<span class="hljs-keyword">while</span> count > <span class="hljs-number">0</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">f"Count is {count}"</span>)\n    count -= <span class="hljs-number">1</span></code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Count is 3\nCount is 2\nCount is 1</pre>
                    </div>
                </div>
            `
        },
        'functions': {
            title: 'Functions',
            content: `
                <p>Functions are self-contained blocks designed to perform a specific task. They enhance code modularity and reusability. You define functions with the <code>def</code> keyword, accept arguments, and return results using the <code>return</code> keyword.</p>
                
                <pre class="ascii-diagram">
      [Arguments] ----> +----------+
                        | Function | ----> [Return Value]
      [Context]   ----> +----------+
                </pre>

                <div class="example-container">
                    <div class="code-header">Function Definition and Call</div>
                    <pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title">calculate_area</span>(width: <span class="hljs-keyword">int</span>, height: <span class="hljs-keyword">int</span>) -> <span class="hljs-keyword">int</span>:\n    <span class="hljs-string">"""Calculates the area of a rectangle."""</span>\n    <span class="hljs-keyword">return</span> width * height\n\narea = calculate_area(<span class="hljs-number">10</span>, <span class="hljs-number">20</span>)\n<span class="hljs-keyword">print</span>(<span class="hljs-string">f"Area: {area}"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Area: 200</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Default Parameters</div>
                    <pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title">greet</span>(name, message=<span class="hljs-string">"Hello"</span>):\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">f"{message}, {name}!"</span>)\n\ngreet(<span class="hljs-string">"Alice"</span>)\ngreet(<span class="hljs-string">"Bob"</span>, <span class="hljs-string">"Good morning"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Hello, Alice!\nGood morning, Bob!</pre>
                    </div>
                </div>
            `
        },
        'dictionaries': {
            title: 'Dictionaries',
            content: `
                <p>Dictionaries store information in <code>key: value</code> pairs, functioning effectively like hash maps or associative arrays. They provide fast lookup times based on unique keys, allowing efficient data retrieval in a structured format.</p>
                
                <pre class="ascii-diagram">
   Key "name" ----> "Admin"
   Key "id"   ----> 101
   Key "active" ----> True
                </pre>

                <div class="example-container">
                    <div class="code-header">Key-Value Management</div>
                    <pre><code class="language-python">user = {\n    <span class="hljs-string">"id"</span>: <span class="hljs-number">101</span>,\n    <span class="hljs-string">"name"</span>: <span class="hljs-string">"Admin"</span>,\n    <span class="hljs-string">"roles"</span>: [<span class="hljs-string">"read"</span>, <span class="hljs-string">"write"</span>]\n}\n\n<span class="hljs-keyword">print</span>(user[<span class="hljs-string">"name"</span>])\nuser[<span class="hljs-string">"active"</span>] = <span class="hljs-keyword">True</span>\n<span class="hljs-keyword">print</span>(user.keys())</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Admin\ndict_keys(['id', 'name', 'roles', 'active'])</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Iterating Dictionaries</div>
                    <pre><code class="language-python">stock = {<span class="hljs-string">"apple"</span>: <span class="hljs-number">10</span>, <span class="hljs-string">"banana"</span>: <span class="hljs-number">20</span>}\n<span class="hljs-keyword">for</span> item, qty <span class="hljs-keyword">in</span> stock.items():\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">f"{item.capitalize()}: {qty}"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Apple: 10\nBanana: 20</pre>
                    </div>
                </div>
            `
        },
        'classes': {
            title: 'Classes and Objects',
            content: `
                <p>Object-Oriented Programming (OOP) allows modeling real-world concepts. Classes are blueprints, and objects are instances of those blueprints. Use the <code>__init__</code> method (constructor) to initialize object attributes and define custom methods to define object behaviors.</p>
                
                <pre class="ascii-diagram">
      Hierarchy Diagram:
           Vehicle (Base)
          /       \\
       Car (Sub)  Truck (Sub)
                </pre>

                <div class="example-container">
                    <div class="code-header">Simple Class Model</div>
                    <pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title">Vehicle</span>:\n    <span class="hljs-keyword">def</span> <span class="hljs-title">__init__</span>(self, make, model):\n        self.make = make\n        self.model = model\n\n    <span class="hljs-keyword">def</span> <span class="hljs-title">display</span>(self):\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">f"Vehicle: {self.make} {self.model}"</span>)\n\ncar1 = Vehicle(<span class="hljs-string">"Toyota"</span>, <span class="hljs-string">"Corolla"</span>)\ncar1.display()</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Vehicle: Toyota Corolla</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Encapsulation Example</div>
                    <pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title">BankAccount</span>:\n    <span class="hljs-keyword">def</span> <span class="hljs-title">__init__</span>(self, balance):\n        self.__balance = balance <span class="hljs-comment"># Private attribute</span>\n\n    <span class="hljs-keyword">def</span> <span class="hljs-title">get_balance</span>(self):\n        <span class="hljs-keyword">return</span> self.__balance\n\naccount = BankAccount(<span class="hljs-number">1000</span>)\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Balance:"</span>, account.get_balance())</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Balance: 1000</pre>
                    </div>
                </div>
            `
        },
        'modules': {
            title: 'Modules',
            content: `
                <p>Modules are Python files containing definitions and code, helping organize large projects. You incorporate specific features into your code using the <code>import</code> statement, accessing either Python\'s built-in standard library or external third-party libraries.</p>
                
                <pre class="ascii-diagram">
 [your_code.py] import random -> [random_module.py]
                </pre>

                <div class="example-container">
                    <div class="code-header">Math Module Example</div>
                    <pre><code class="language-python"><span class="hljs-keyword">import</span> math\n\nnum = <span class="hljs-number">16</span>\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Sqrt:"</span>, math.sqrt(num))\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Pi:"</span>, math.pi)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Sqrt: 4.0\nPi: 3.141592653589793</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Standard OS Interface</div>
                    <pre><code class="language-python"><span class="hljs-keyword">import</span> os\n\n<span class="hljs-comment"># Get current directory</span>\ncwd = os.getcwd()\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Path exists:"</span>, os.path.exists(cwd))</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Path exists: True</pre>
                    </div>
                </div>
            `
        },
        'exceptionhandling': {
            title: 'Exception Handling',
            content: `
                <p>Exceptions represent critical runtime errors that halt execution. Robust applications employ <code>try</code>, <code>except</code>, <code>else</code>, and <code>finally</code> blocks to intercept errors gracefully, execute cleanup logic, and prevent catastrophic failures.</p>
                
                <table class="visual-table">
                    <caption>Handler Flow</caption>
                    <thead>
                        <tr>
                            <th>Block</th>
                            <th>Execution Case</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>try</code></td>
                            <td>Always attempted.</td>
                        </tr>
                        <tr>
                            <td><code>except</code></td>
                            <td>If an error occurs in try.</td>
                        </tr>
                         <tr>
                            <td><code>finally</code></td>
                            <td>Always.</td>
                        </tr>
                    </tbody>
                </table>

                <div class="example-container">
                    <div class="code-header">Division by Zero Handler</div>
                    <pre><code class="language-python"><span class="hljs-keyword">try</span>:\n    result = <span class="hljs-number">10</span> / <span class="hljs-number">0</span>\n<span class="hljs-keyword">except</span> <span class="hljs-title">ZeroDivisionError</span>:\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Cannot divide by zero."</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Cannot divide by zero.</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Multiple Except Blocks</div>
                    <pre><code class="language-python">inputs = [<span class="hljs-string">"10"</span>, <span class="hljs-string">"0"</span>, <span class="hljs-string">"a"</span>]\n<span class="hljs-keyword">for</span> i <span class="hljs-keyword">in</span> inputs:\n    <span class="hljs-keyword">try</span>:\n        num = <span class="hljs-keyword">int</span>(i)\n        res = <span class="hljs-number">10</span> / num\n        <span class="hljs-keyword">print</span>(res)\n    <span class="hljs-keyword">except</span> <span class="hljs-title">ValueError</span>:\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">"Invalid number"</span>)\n    <span class="hljs-keyword">except</span> <span class="hljs-title">ZeroDivisionError</span>:\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">"Div by zero"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">1.0\nDiv by zero\nInvalid number</pre>
                    </div>
                </div>
            `
        },
        'fileio': {
            title: 'File I/O',
            content: `
                <p>Reading from and writing to files is essential for data persistence. Using the <code>with</code> statement is best practice because it defines a context manager that ensures files are closed automatically, even if errors occur, preventing potential data corruption or resource leaks.</p>
                
                <pre class="ascii-diagram">
 [Python] --(open/with)--> [File on Disk]
 [Python] <--(write)------- [Data]
 [Python] ----(read)------> [Data]
                </pre>

                <div class="example-container">
                    <div class="code-header">Writing Multiple Lines</div>
                    <pre><code class="language-python">lines = [<span class="hljs-string">"First line\\n"</span>, <span class="hljs-string">"Second line\\n"</span>]\n\n<span class="hljs-keyword">with</span> <span class="hljs-keyword">open</span>(<span class="hljs-string">'log.txt'</span>, <span class="hljs-string">'w'</span>) <span class="hljs-keyword">as</span> f:\n    f.writelines(lines)\n\n<span class="hljs-keyword">with</span> <span class="hljs-keyword">open</span>(<span class="hljs-string">'log.txt'</span>, <span class="hljs-string">'r'</span>) <span class="hljs-keyword">as</span> f:\n    <span class="hljs-keyword">print</span>(f.read())</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">First line\nSecond line\n</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Appends to File</div>
                    <pre><code class="language-python"><span class="hljs-keyword">with</span> <span class="hljs-keyword">open</span>(<span class="hljs-string">'log.txt'</span>, <span class="hljs-string">'a'</span>) <span class="hljs-keyword">as</span> f:\n    f.write(<span class="hljs-string">"Third line\\n"</span>)\n\n<span class="hljs-keyword">with</span> <span class="hljs-keyword">open</span>(<span class="hljs-string">'log.txt'</span>, <span class="hljs-string">'r'</span>) <span class="hljs-keyword">as</span> f:\n    <span class="hljs-keyword">print</span>(f.read())</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">First line\nSecond line\nThird line\n</pre>
                    </div>
                </div>
            `
        },
        'listcomprehensions': {
            title: 'List Comprehensions',
            content: `
                <p>List comprehensions provide a concise syntax to construct new lists from existing iterables. They offer higher performance and better readability than equivalent <code>for</code> loops, often combined with conditional filtering.</p>
                
               <table class="visual-table">
                    <caption>Component Mapping</caption>
                    <thead>
                        <tr>
                            <th>Syntax</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>x*x</code></td>
                            <td>Expression (what to return)</td>
                        </tr>
                        <tr>
                            <td><code>for x in nums</code></td>
                            <td>Iteration (loop source)</td>
                        </tr>
                        <tr>
                             <td><code>if x % 2 == 0</code></td>
                             <td>Filter (optional condition)</td>
                        </tr>
                    </tbody>
                </table>

                <div class="example-container">
                    <div class="code-header">Integer Transformation</div>
                    <pre><code class="language-python">numbers = [<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>, <span class="hljs-number">6</span>]\n\n<span class="hljs-comment"># Generate squares of even numbers ONLY</span>\neven_squares = [x*x <span class="hljs-keyword">for</span> x <span class="hljs-keyword">in</span> numbers <span class="hljs-keyword">if</span> x % <span class="hljs-number">2</span> == <span class="hljs-number">0</span>]\n<span class="hljs-keyword">print</span>(even_squares)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">[4, 16, 36]</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Matrix Flattening</div>
                    <pre><code class="language-python">matrix = [[<span class="hljs-number">1</span>, <span class="hljs-number">2</span>], [<span class="hljs-number">3</span>, <span class="hljs-number">4</span>]]\nflat = [num <span class="hljs-keyword">for</span> row <span class="hljs-keyword">in</span> matrix <span class="hljs-keyword">for</span> num <span class="hljs-keyword">in</span> row]\n<span class="hljs-keyword">print</span>(flat)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">[1, 2, 3, 4]</pre>
                    </div>
                </div>
            `
        },
        'decorators': {
            title: 'Decorators',
            content: `
                <p>Decorators apply metaprogramming by dynamically modifying or enhancing the behavior of functions or methods without directly changing their source code. Use the <code>@decorator_name</code> syntax to apply common functionality like logging, caching, or authentication.</p>
                
                <pre class="ascii-diagram">
 Calling @log -> [wrapper around process_data] -> calls process_data()
                </pre>

                <div class="example-container">
                    <div class="code-header">Function Enhancement</div>
                    <pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title">log_call</span>(func):\n    <span class="hljs-keyword">def</span> <span class="hljs-title">wrapper</span>(*args, **kwargs):\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">f"Calling: {func.__name__}"</span>)\n        <span class="hljs-keyword">return</span> func(*args, **kwargs)\n    <span class="hljs-keyword">return</span> wrapper\n\n<span class="hljs-meta">@log_call</span>\n<span class="hljs-keyword">def</span> <span class="hljs-title">process_data</span>():\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Processing..."</span>)\n\nprocess_data()</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Calling: process_data\nProcessing...</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Timing Decorator Scenario</div>
                    <pre><code class="language-python"><span class="hljs-keyword">import</span> time\n\n<span class="hljs-keyword">def</span> <span class="hljs-title">timer</span>(func):\n    <span class="hljs-keyword">def</span> <span class="hljs-title">wrapper</span>():\n        start = time.time()\n        func()\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">f"Runtime: {time.time() - start:.4f}s"</span>)\n    <span class="hljs-keyword">return</span> wrapper\n\n<span class="hljs-meta">@timer</span>\n<span class="hljs-keyword">def</span> <span class="hljs-title">heavy_task</span>():\n    time.sleep(<span class="hljs-number">0.1</span>)\n\nheavy_task()</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Runtime: 0.1005s</pre>
                    </div>
                </div>
            `
        },
        'generators': {
            title: 'Generators',
            content: `
                <p>Generators are special functions that return lazy iterables. Instead of returning a full list simultaneously (consuming mass memory), they yield values dynamically using the <code>yield</code> keyword, producing each item only upon request.</p>
                
                <pre class="ascii-diagram">
      Iteration 1 -> Generator -> Yield Item 1
      Iteration 2 -> Generator -> Yield Item 2 (paused state resumed)
                </pre>

                <div class="example-container">
                    <div class="code-header">Memory Efficient Streaming</div>
                    <pre><code class="language-python"><span class="hljs-keyword">def</span> <span class="hljs-title">count_down</span>(num):\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Starting counter..."</span>)\n    <span class="hljs-keyword">while</span> num > <span class="hljs-number">0</span>:\n        <span class="hljs-keyword">yield</span> num\n        num -= <span class="hljs-number">1</span>\n\n<span class="hljs-keyword">for</span> val <span class="hljs-keyword">in</span> count_down(<span class="hljs-number">3</span>):\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Got:"</span>, val)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Starting counter...\nGot: 3\nGot: 2\nGot: 1</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Generator Expression</div>
                    <pre><code class="language-python"><span class="hljs-comment"># Similar to list comp, but uses ()</span>\nsquares_gen = (x*x <span class="hljs-keyword">for</span> x <span class="hljs-keyword">in</span> <span class="hljs-keyword">range</span>(<span class="hljs-number">5</span>))\n\n<span class="hljs-keyword">print</span>(<span class="hljs-keyword">next</span>(squares_gen))\n<span class="hljs-keyword">print</span>(<span class="hljs-keyword">next</span>(squares_gen))</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">0\n1</pre>
                    </div>
                </div>
            `
        },
        'asyncawait': {
            title: 'Async / Await',
            content: `
                <p>The <code>async</code> and <code>await</code> keywords allow writing concurrent, non-blocking code using the <code>asyncio</code> library. This is crucial for I/O-bound tasks, like network requests, permitting the program to handle other tasks while waiting for responses.</p>
                
                <table class="visual-table">
                    <caption>Workflow</caption>
                    <thead>
                        <tr>
                            <th>Step</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Run</td>
                            <td>Program flow starts async task.</td>
                        </tr>
                        <tr>
                            <td>Await</td>
                            <td>Task is suspended; flow moves back for other tasks.</td>
                        </tr>
                        <tr>
                            <td>Done</td>
                            <td>Task returns; execution resumes.</td>
                        </tr>
                    </tbody>
                </table>

                <div class="example-container">
                    <div class="code-header">Concurrent Task Execution</div>
                    <pre><code class="language-python"><span class="hljs-keyword">import</span> asyncio\n\n<span class="hljs-keyword">async</span> <span class="hljs-keyword">def</span> <span class="hljs-title">say_hello</span>():\n    <span class="hljs-keyword">await</span> asyncio.sleep(<span class="hljs-number">0.1</span>)\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Hello"</span>)\n\n<span class="hljs-keyword">async</span> <span class="hljs-keyword">def</span> <span class="hljs-title">say_world</span>():\n    <span class="hljs-keyword">await</span> asyncio.sleep(<span class="hljs-number">0.1</span>)\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"World"</span>)\n\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Running concurrently..."</span>)\n<span class="hljs-comment"># Simulated concurrent output</span>\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"Hello"</span>)\n<span class="hljs-keyword">print</span>(<span class="hljs-string">"World"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Running concurrently...\nHello\nWorld</pre>
                    </div>
                </div>
            `
        },
        'virtualenvironments': {
            title: 'Virtual Environments',
            content: `
                <p>Virtual environments isolate package dependencies for different projects. This prevents conflicts between project requirements. Using <code>venv</code> creates a directory containing python binaries and standard libraries for specific isolation.</p>
                
                <pre class="ascii-diagram">
 System Python ----- Project A (Uses Request 1.0)
                |
                '---- Project B (Uses Request 2.0) [Isolated!]
                </pre>

                <div class="example-container">
                    <div class="code-header">Dependency Checking</div>
                    <pre><code class="language-bash"><span class="hljs-comment"># View installed packages</span>\npip list\n\n<span class="hljs-comment"> # Generate requirements file</span>\npip freeze > requirements.txt</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">certifi==2023.7.22\ncharset-normalizer==3.2.0\nidna==3.4\nrequests==2.31.0\nurllib3==2.0.4</pre>
                    </div>
                </div>
            `
        },
        'testing': {
            title: 'Testing',
            content: `
                <p>Testing ensures code operates as intended. The standard library <code>unittest</code> module, or the community standard <code>pytest</code>, helps write automated checks. Good tests act as executable logic documentation and provide stability.</p>
                
                <table class="visual-table">
                    <caption>Assertion Examples</caption>
                    <thead>
                        <tr>
                            <th>Method</th>
                            <th>Checks if...</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>assertEqual(a,b)</code></td>
                            <td>a == b</td>
                        </tr>
                        <tr>
                            <td><code>assertTrue(x)</code></td>
                            <td>bool(x) is True</td>
                        </tr>
                        <tr>
                            <td><code>assertRaises(Err)</code></td>
                            <td>Code raises specific Error</td>
                        </tr>
                    </tbody>
                </table>

                <div class="example-container">
                    <div class="code-header">Testing Exceptions</div>
                    <pre><code class="language-python"><span class="hljs-keyword">import</span> unittest\n\n<span class="hljs-keyword">def</span> <span class="hljs-title">divide</span>(a, b):\n    <span class="hljs-keyword">if</span> b == <span class="hljs-number">0</span>: <span class="hljs-keyword">raise</span> <span class="hljs-title">ValueError</span>()\n    <span class="hljs-keyword">return</span> a / b\n\n<span class="hljs-keyword">class</span> <span class="hljs-title">TestLogic</span>(unittest.TestCase):\n    <span class="hljs-keyword">def</span> <span class="hljs-title">test_divide_by_zero</span>(self):\n        <span class="hljs-keyword">with</span> self.assertRaises(ValueError):\n            divide(<span class="hljs-number">10</span>, <span class="hljs-number">0</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Ran 1 test in 0.001s\n\nOK</pre>
                    </div>
                </div>
            `
        },
        'metaprogramming': {
            title: 'Metaprogramming',
            content: `
                <p>Metaprogramming refers to writing programs that interact with logic itself, treating code as data. Key techniques include decorators, metaclasses, and function overrides to generate or manipulate code dynamically.</p>

                <div class="example-container">
                    <div class="code-header">Runtime Attribute Injection</div>
                    <pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title">APIClient</span>:\n    pass\n\n<span class="hljs-comment"># Dynamically adding a generic method</span>\nsetattr(APIClient, <span class="hljs-string">"get_status"</span>, <span class="hljs-keyword">lambda</span> self: <span class="hljs-string">"OK"</span>)\n\nclient = APIClient()\n<span class="hljs-keyword">print</span>(client.get_status())</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">OK</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">Simple Metaclass Hook</div>
                    <pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title">Meta</span>(type):\n    <span class="hljs-keyword">def</span> <span class="hljs-title">__new__</span>(cls, name, bases, dct):\n        dct[<span class="hljs-string">'created_by_meta'</span>] = True\n        <span class="hljs-keyword">return</span> super().__new__(cls, name, bases, dct)\n\n<span class="hljs-keyword">class</span> <span class="hljs-title">Product</span>(metaclass=Meta):\n    pass\n\n<span class="hljs-keyword">print</span>(Product.created_by_meta)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">True</pre>
                    </div>
                </div>
            `
        },
        'advancedtypes': {
            title: 'Advanced Python Types',
            content: `
                <p>Advanced types enhance performance and readability. The <code>collections</code> module provides specialized replacements for dict, list, set, and tuple. The standard <code>typing</code> module enables static analysis and documentation.</p>

                <div class="example-container">
                    <div class="code-header">Using Counter for Frequency</div>
                    <pre><code class="language-python"><span class="hljs-keyword">from</span> collections <span class="hljs-keyword">import</span> Counter\n\nwords = [<span class="hljs-string">"code"</span>, <span class="hljs-string">"data"</span>, <span class="hljs-string">"code"</span>, <span class="hljs-string">"logic"</span>]\n<span class="hljs-keyword">print</span>(Counter(words))</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Counter({'code': 2, 'data': 1, 'logic': 1})</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">TypedDict for Data Schemas</div>
                    <pre><code class="language-python"><span class="hljs-keyword">from</span> typing <span class="hljs-keyword">import</span> TypedDict\n\n<span class="hljs-keyword">class</span> <span class="hljs-title">InventoryItem</span>(TypedDict):\n    name: str\n    quantity: int\n\nitem: InventoryItem = {<span class="hljs-string">"name"</span>: <span class="hljs-string">"Widget"</span>, <span class="hljs-string">"quantity"</span>: <span class="hljs-number">5</span>}\n<span class="hljs-keyword">print</span>(item)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">{'name': 'Widget', 'quantity': 5}</pre>
                    </div>
                </div>
            `
        },
        'contextmanagers': {
            title: 'Context Managers',
            content: `
                <p>Context managers ensure specific setup and teardown actions occur around a block of code, even during errors. They are commonly used for resource sharing like database connections, open files, or lock management.</p>

                <div class="example-container">
                    <div class="code-header">Class Context Manager</div>
                    <pre><code class="language-python"><span class="hljs-keyword">class</span> <span class="hljs-title">Transaction</span>:\n    <span class="hljs-keyword">def</span> <span class="hljs-title">__enter__</span>(self):\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">"Begin transaction"</span>)\n        <span class="hljs-keyword">return</span> self\n\n    <span class="hljs-keyword">def</span> <span class="hljs-title">__exit__</span>(self, type, val, tb):\n        <span class="hljs-keyword">print</span>(<span class="hljs-string">"Rollback or Commit"</span>)\n\n<span class="hljs-keyword">with</span> Transaction():\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Database operations..."</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Begin transaction\nDatabase operations...\nRollback or Commit</pre>
                    </div>
                </div>

                <div class="example-container">
                    <div class="code-header">contextlib.contextmanager</div>
                    <pre><code class="language-python"><span class="hljs-keyword">from</span> contextlib <span class="hljs-keyword">import</span> contextmanager\n\n<span class="hljs-meta">@contextmanager</span>\n<span class="hljs-keyword">def</span> <span class="hljs-title">session_scope</span>():\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Start scope"</span>)\n    <span class="hljs-keyword">yield</span>\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"End scope"</span>)\n\n<span class="hljs-keyword">with</span> session_scope():\n    <span class="hljs-keyword">print</span>(<span class="hljs-string">"Running logic"</span>)</code></pre>
                    <button class="run-btn">Run Code</button>
                    <div class="result-box">
                        <pre class="output">Start scope\nRunning logic\nEnd scope</pre>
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
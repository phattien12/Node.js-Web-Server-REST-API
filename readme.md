<h1 align="center">🚀 Node.js Web Server & REST API</h1>

<p align="center">
  <b>HTTP Module • File System • RESTful API • Pure Node.js</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js">
  <img src="https://img.shields.io/badge/HTTP-Native-blue">
  <img src="https://img.shields.io/badge/No%20Framework-Pure%20Node.js-red">
</p>

<hr/>

<hr/>

<h2>📖 Overview</h2>

<p>
This project demonstrates how to build a complete backend application using <b>pure Node.js</b> 
without any external libraries or frameworks.
</p>

<p>
It covers core backend concepts including:
</p>

<ul>
  <li>Creating an HTTP server</li>
  <li>Handling GET and POST requests</li>
  <li>Processing form data</li>
  <li>Reading HTML files using the file system</li>
  <li>Building a RESTful API</li>
</ul>

<hr/>

<h2>✨ Features</h2>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Build web server using native <b>http module</b>
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Handle GET & POST requests manually
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Process HTML forms and user input
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Read HTML files using <b>fs module</b>
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Build RESTful API for student management
</div>

<div style="background-color:#f6f8fa; padding:12px; border-radius:8px; margin-bottom:10px;">
✔ Handle routing, query strings, and errors
</div>

<hr/>

<h2>⚙️ Functionalities</h2>

<h3>🧮 Basic Calculation Web Page</h3>

<ul>
  <li>Access <b>http://localhost</b> to view the form</li>
  <li>Users input required values</li>
  <li>Submit form to <b>/result</b></li>
  <li>Server processes data and returns result</li>
</ul>

<h4>✔ Features</h4>
<ul>
  <li>Handles missing input validation</li>
  <li>Displays error messages when necessary</li>
  <li>Handles invalid routes gracefully</li>
</ul>

<hr/>

<h3>🔐 Login System (POST Request)</h3>

<ul>
  <li>Homepage displays login form (email & password)</li>
  <li>Form submits data using <b>POST method</b></li>
  <li>Server processes request at <b>/login</b></li>
</ul>

<h4>✔ Behaviors</h4>
<ul>
  <li>Validates user input</li>
  <li>Displays error if fields are missing</li>
  <li>Returns success message on valid login</li>
  <li>Rejects GET request to /login</li>
</ul>

<h4>📂 Implementation Details</h4>
<ul>
  <li>HTML content loaded using <b>fs module</b></li>
  <li>Form data parsed manually from request body</li>
</ul>

<hr/>

<h3>📡 RESTful API - Student Management</h3>

<h4>📍 Endpoint: /students</h4>

<table border="1" cellpadding="8" cellspacing="0">
<tr>
  <th>Method</th>
  <th>Description</th>
</tr>
<tr>
  <td>GET</td>
  <td>Return list of students (JSON)</td>
</tr>
<tr>
  <td>POST</td>
  <td>Add a new student</td>
</tr>
</table>

<br/>

<h4>📍 Endpoint: /students/{id}</h4>

<table border="1" cellpadding="8" cellspacing="0">
<tr>
  <th>Method</th>
  <th>Description</th>
</tr>
<tr>
  <td>GET</td>
  <td>Get student by ID</td>
</tr>
<tr>
  <td>PUT</td>
  <td>Update student data</td>
</tr>
<tr>
  <td>DELETE</td>
  <td>Delete student</td>
</tr>
</table>

<h4>📌 Notes</h4>
<ul>
  <li>Data stored in memory (or initialized manually)</li>
  <li>Responses returned in JSON format</li>
  <li>Invalid endpoints return error messages</li>
</ul>

<hr/>

<h2>🧪 Technologies Used</h2>

<ul>
  <li>Node.js</li>
  <li>HTTP Module</li>
  <li>File System (fs)</li>
  <li>URL Module</li>
  <li>Query String</li>
  <li>JavaScript (ES6)</li>
</ul>

<hr/>

<h2>🚀 How to Run</h2>

<ol>
  <li>Install Node.js</li>
  <li>Open terminal</li>
  <li>Run the server:</li>
</ol>

<pre>
node main.js
</pre>

<ol start="4">
  <li>Open browser:</li>
</ol>

<pre>
http://localhost
</pre>

<hr/>

<h2>🧪 API Testing</h2>

<p>You can test the API using tools like:</p>

<ul>
  <li>Postman</li>
  <li>Thunder Client (VS Code)</li>
  <li>cURL</li>
</ul>

<hr/>

<h2>⚠️ Error Handling</h2>

<ul>
  <li>Invalid routes return error message</li>
  <li>Missing form data handled properly</li>
  <li>Unsupported HTTP methods rejected</li>
</ul>

<hr/>

<h2>💡 Key Concepts</h2>

<ul>
  <li>Node.js REPL</li>
  <li>Callbacks</li>
  <li>Event-driven programming</li>
  <li>Streams</li>
  <li>Modules system</li>
  <li>HTTP protocol (headers, status codes)</li>
</ul>

<hr/>

<h2>👨‍💻 Author</h2>

<p>
<b>Name:</b> Phat <br/>
<b>Project:</b> Node.js Web Server & REST API  
</p>

<hr/>

<p align="center">
  ⚡ Built with pure Node.js - no frameworks, just fundamentals
</p>
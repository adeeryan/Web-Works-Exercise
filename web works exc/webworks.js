// Part One: Solidify Terminology 

// HTTP- The set of rules browsers and servers use to send and recieve data
// URL- The full web address that points to a specific resource online.
// DNS- A system that translates domain names into IP addresses so your browers can find the right server.
// Query String- Extra info tacked onto a URL after a ?, used to pass data to a server.
// Two HTTP Verbs- GET and POST. GET retrieves data wohtout changing anything; POST sends data to the server.
// HTTP Request- A message your browser sends to a server asking for something.
// HTTP Response- The server's reply, which includes the data or an error.
// HTTP Header- Extra metadata send with a request or response. 
// What happens when you type a URL- Your browser uses DNS to look up the IP, connects to the server, sends an HTTP GET request, and the server sends back an HTTP response with the page content.

// Part Two: Practice Tools
   // Answers
// 1. IT returned 5 pirate jokes in JSON format.
// 2. Used nslookup instead (dig not available in windows), IP addresses are 104.21.66.15 and 172.67.198.173
// 3. Used VS Code Live Server extension instead (python not installed), Served index.html at http://127.0.0.1:5500/index.html

// Part Three: Explore Dev Tools

// Built a simple HTML form using method="GET". After submitting, the form data appeared in the URL as a quey string:?username=adrian&city=pico+rivera
// Viewed request and response headers in Dev Tools Network tab:
// -Response headers: Content-Type: text/html, Last-Modified
// -Request headers: Sec-Ch-Ua, Sec-Ch-Ua Platform: Windows
// Changed form to method="POST" and amd resubmitted. The data no longer appeared in the URL. It was in the Payload tab instead as forn data.

// Part Four: Explore the URL API

// Practiced using the URL class in the browser console. The URL API lets JavaScript read and manipulate pars of a URL, especially the query string, without manually parsing it.
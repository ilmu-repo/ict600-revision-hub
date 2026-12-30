'use strict';
const docs={"n1": {"file": "ICT600-Chapter-1.pdf", "size": "4.9 MB", "pages": 124, "path": "resources/notes/ICT600-Chapter-1.pdf"}, "n2": {"file": "ICT600-Chapter-2.pdf", "size": "2.8 MB", "pages": 128, "path": "resources/notes/ICT600-Chapter-2.pdf"}, "n3": {"file": "ICT600-Chapter-3.pdf", "size": "1.7 MB", "pages": 74, "path": "resources/notes/ICT600-Chapter-3.pdf"}, "n4": {"file": "ICT600-Chapter-4.pdf", "size": "786 KB", "pages": 71, "path": "resources/notes/ICT600-Chapter-4.pdf"}, "n5": {"file": "ICT600-Chapter-5.pdf", "size": "1.2 MB", "pages": 67, "path": "resources/notes/ICT600-Chapter-5.pdf"}, "n6": {"file": "ICT600-Chapter-6.pdf", "size": "2.0 MB", "pages": 62, "path": "resources/notes/ICT600-Chapter-6.pdf"}, "n7": {"file": "ICT600-Chapter-7.pdf", "size": "811 KB", "pages": 38, "path": "resources/notes/ICT600-Chapter-7.pdf"}, "n8": {"file": "ICT600-Chapter-8.pdf", "size": "1.2 MB", "pages": 57, "path": "resources/notes/ICT600-Chapter-8.pdf"}, "n9": {"file": "ICT600-Chapter-9.pdf", "size": "3.0 MB", "pages": 108, "path": "resources/notes/ICT600-Chapter-9.pdf"}, "p0": {"file": "ICT600-Final-December-2019-Question.pdf", "size": "265 KB", "pages": 6, "path": "resources/exams/finals/Questions/ICT600-Final-December-2019-Question.pdf"}, "s0": {"file": "ICT600-Final-December-2019-Corrected-Student-Scheme.pdf", "size": "95 KB", "pages": 9, "path": "resources/exams/finals/ICT600-Final-December-2019-Corrected-Student-Scheme.pdf"}, "p1": {"file": "ICT600-Final-January-2024-Question.pdf", "size": "195 KB", "pages": 5, "path": "resources/exams/finals/Questions/ICT600-Final-January-2024-Question.pdf"}, "s1": {"file": "ICT600-Final-January-2024-Corrected-Student-Scheme.pdf", "size": "92 KB", "pages": 8, "path": "resources/exams/finals/ICT600-Final-January-2024-Corrected-Student-Scheme.pdf"}, "p2": {"file": "ICT600-Final-July-2024-Question.pdf", "size": "254 KB", "pages": 7, "path": "resources/exams/finals/Questions/ICT600-Final-July-2024-Question.pdf"}, "s2": {"file": "ICT600-Final-July-2024-Corrected-Student-Scheme.pdf", "size": "89 KB", "pages": 8, "path": "resources/exams/finals/ICT600-Final-July-2024-Corrected-Student-Scheme.pdf"}, "p3": {"file": "ICT600-Final-February-2025-Question.pdf", "size": "264 KB", "pages": 6, "path": "resources/exams/finals/Questions/ICT600-Final-February-2025-Question.pdf"}, "s3": {"file": "ICT600-Final-February-2025-Corrected-Student-Scheme.pdf", "size": "92 KB", "pages": 8, "path": "resources/exams/finals/ICT600-Final-February-2025-Corrected-Student-Scheme.pdf"}, "p4": {"file": "ICT600-Final-July-2025-Question.pdf", "size": "252 KB", "pages": 6, "path": "resources/exams/finals/Questions/ICT600-Final-July-2025-Question.pdf"}, "s4": {"file": "ICT600-Final-July-2025-Corrected-Student-Scheme.pdf", "size": "89 KB", "pages": 8, "path": "resources/exams/finals/ICT600-Final-July-2025-Corrected-Student-Scheme.pdf"}, "p5": {"file": "ICT600-Final-February-2026-Question.pdf", "size": "1.3 MB", "pages": 6, "path": "resources/exams/finals/Questions/ICT600-Final-February-2026-Question.pdf"}, "s5": {"file": "ICT600-Final-February-2026-Corrected-Student-Scheme.pdf", "size": "94 KB", "pages": 8, "path": "resources/exams/finals/ICT600-Final-February-2026-Corrected-Student-Scheme.pdf"}, "p6": {"file": "ICT600-Final-July-2026-Question.pdf", "size": "1.6 MB", "pages": 5, "path": "resources/exams/finals/Questions/ICT600-Final-July-2026-Question.pdf"}, "s6": {"file": "ICT600-Final-July-2026-Corrected-Student-Scheme.pdf", "size": "86 KB", "pages": 7, "path": "resources/exams/finals/ICT600-Final-July-2026-Corrected-Student-Scheme.pdf"}, "p7": {"file": "ICT600-Test1-May-2020-Question.pdf", "size": "116 KB", "pages": 3, "path": "resources/exams/tests/Questions/ICT600-Test1-May-2020-Question.pdf"}, "s7": {"file": "ICT600-Test1-May-2020-Corrected-Student-Scheme.pdf", "size": "75 KB", "pages": 5, "path": "resources/exams/tests/ICT600-Test1-May-2020-Corrected-Student-Scheme.pdf"}, "p8": {"file": "ICT600-Test1-20252-Question.pdf", "size": "417 KB", "pages": 5, "path": "resources/exams/tests/Questions/ICT600-Test1-20252-Question.pdf"}, "s8": {"file": "ICT600-Test1-20252-Corrected-Student-Scheme.pdf", "size": "87 KB", "pages": 8, "path": "resources/exams/tests/ICT600-Test1-20252-Corrected-Student-Scheme.pdf"}, "p9": {"file": "ICT600-Test1-20254-Question.pdf", "size": "157 KB", "pages": 5, "path": "resources/exams/tests/Questions/ICT600-Test1-20254-Question.pdf"}, "s9": {"file": "ICT600-Test1-20254-Corrected-Student-Scheme.pdf", "size": "85 KB", "pages": 7, "path": "resources/exams/tests/ICT600-Test1-20254-Corrected-Student-Scheme.pdf"}, "p10": {"file": "ICT600-Test1-20262-Question.pdf", "size": "152 KB", "pages": 5, "path": "resources/exams/tests/Questions/ICT600-Test1-20262-Question.pdf"}, "s10": {"file": "ICT600-Test1-20262-Corrected-Student-Scheme.pdf", "size": "82 KB", "pages": 7, "path": "resources/exams/tests/ICT600-Test1-20262-Corrected-Student-Scheme.pdf"}}, papers=[{"i": 0, "t": "December 2019", "kind": "Final exam", "m": "100", "qs": [{"n": "A 1(a)", "m": 6, "c": [1], "s": "Describe a web application, web server and web browser.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 43}}, {"n": "A 1(b)", "m": 4, "c": [1], "s": "List four types of cloud services.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 91}}, {"n": "A 2(a)", "m": 4, "c": [2], "s": "Explain two values of the target attribute in an HTML link.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 16}}, {"n": "A 2(b)", "m": 6, "c": [2], "s": "Name six parts of a website.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"2": 91}}, {"n": "A 3(a)", "m": 4, "c": [3], "s": "State two rules for naming JavaScript variables.", "p": 2, "paperPage": 2, "slot": 3, "notes": {"3": 24}}, {"n": "A 3(b)", "m": 6, "c": [3], "s": "Describe two ways to include jQuery on a page.", "p": 3, "paperPage": 2, "slot": 1, "notes": {"3": 66}}, {"n": "A 4(a)", "m": 6, "c": [4], "s": "Show the output of the while and do-while loops.", "p": 3, "paperPage": 3, "slot": 2, "notes": {"4": 48}}, {"n": "A 4(b)", "m": 6, "c": [4], "s": "Write a two-argument function and produce the three birth-year lines.", "p": 4, "paperPage": 3, "slot": 1, "notes": {"4": 57}}, {"n": "A 4(c)", "m": 8, "c": [4], "s": "Store the three cars in an indexed PHP array and display them with a loop.", "p": 4, "paperPage": 3, "slot": 2, "notes": {"4": 51}}, {"n": "A 5(a)", "m": 5, "c": [2], "s": "Recreate the Profil Pak Belang article in Figure 1 with its formatted text, image and table.", "p": 5, "paperPage": 4, "notes": {"2": 42}}, {"n": "A 5(b)", "m": 5, "c": [2], "s": "Illustrate the seminar form as the browser displays it.", "p": 6, "paperPage": 4, "endPage": 5, "notes": {"2": 47}}, {"n": "A 5(c)", "m": 10, "c": [2, 3], "s": "Convert MYR to USD at RM4.12 per USD and show the result in an alert.", "p": 7, "paperPage": 5, "notes": {"2": 54, "3": 60}, "related": 2}, {"n": "B 1", "m": 8, "c": [2], "s": "Draw a product page with eight e-commerce features.", "p": 8, "paperPage": 6, "notes": {"2": 91}}, {"n": "B 2", "m": 22, "c": [2, 3, 4, 5], "s": "Build the login, retry and welcome states. Check email format on the client and keep the username and role in the session.", "p": 9, "paperPage": 6, "notes": {"2": 47, "3": 54, "4": 68, "5": 52}, "related": 4}]}, {"i": 1, "t": "January 2024", "kind": "Final exam", "m": "100", "qs": [{"n": "A 1(a)", "m": 8, "c": [1], "s": "Describe the four networks and distinguish who can use them or what area they cover.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 8}}, {"n": "A 1(b)", "m": 10, "c": [1], "s": "Identify four cloud applications for teaching and learning at UiTM, with one example of how to use each.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 89}}, {"n": "A 2(a)", "m": 6, "c": [2], "s": "Reproduce List of Names in HTML.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 46}}, {"n": "A 2(b)", "m": 6, "c": [2], "s": "Write the HTML and CSS for the centred page in Figure 1.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"2": 82}}, {"n": "A 3(a)", "m": 8, "c": [3], "s": "Store the four values separately and reproduce the sample in the browser.", "p": 3, "paperPage": 3, "slot": 1, "notes": {"3": 24}}, {"n": "A 3(b)", "m": 10, "c": [3], "s": "Write and call a JavaScript function to display \"Username: Aidan\".", "p": 3, "paperPage": 3, "slot": 2, "notes": {"3": 34}}, {"n": "A 4(a)", "m": 4, "c": [4], "s": "Display the two rows from a PHP multidimensional array.", "p": 4, "paperPage": 3, "notes": {"4": 38}}, {"n": "A 4(b)", "m": 6, "c": [4], "s": "Write the output of the PHP string operations in order.", "p": 5, "paperPage": 3, "slot": 1, "notes": {"4": 30}}, {"n": "A 5(a)", "m": 6, "c": [2], "s": "Reproduce the table headed Bilangan Mangsa Banjir Pahang 2021 in HTML.", "p": 5, "paperPage": 4, "slot": 2, "notes": {"2": 44}}, {"n": "A 5(b)", "m": 6, "c": [2, 3], "s": "Build the page in Figure 2 using HTML and JavaScript.", "p": 6, "paperPage": 4, "notes": {"2": 11, "3": 60}, "related": 2}, {"n": "B 1", "m": 15, "c": [2], "s": "Draw a checkout wireframe with billing, delivery and payment details.", "p": 7, "paperPage": 5, "notes": {"2": 91}}, {"n": "B 2", "m": 15, "c": [2, 4, 5], "s": "Build the e-commerce signup page in HTML and PHP. Do not store the data in a database.", "p": 8, "paperPage": 5, "notes": {"2": 47, "4": 68, "5": 28}}]}, {"i": 2, "t": "July 2024", "kind": "Final exam", "m": "100", "qs": [{"n": "A 1(a)", "m": 8, "c": [1, 2], "s": "Identify four things an author can do with HTML.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 123, "2": 5}, "related": 1}, {"n": "A 1(b)", "m": 10, "c": [1], "s": "Name five web content management systems.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 97}}, {"n": "A 2(a)", "m": 6, "c": [2], "s": "Briefly describe the six parts of a web page.", "p": 1, "paperPage": 2, "slot": 3, "notes": {"2": 91}}, {"n": "A 2(b)", "m": 6, "c": [2], "s": "Name six tools for client-side development.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 99}}, {"n": "A 3(a)", "m": 8, "c": [6], "s": "Classify four mechanisms that restrict the data in a database.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"6": 34}}, {"n": "A 3(b)", "m": 10, "c": [6], "s": "Insert all three rows in ITEM using one SQL statement.", "p": 3, "paperPage": 2, "slot": 1, "notes": {"6": 50}}, {"n": "A 4(a)", "m": 4, "c": [4], "s": "Display the car stock and sales table from a PHP multidimensional array.", "p": 3, "paperPage": 3, "slot": 2, "notes": {"4": 38}}, {"n": "A 4(b)", "m": 6, "c": [4], "s": "Write the output of the PHP string operations in order.", "p": 4, "paperPage": 3, "notes": {"4": 30}}, {"n": "A 5(a)", "m": 6, "c": [5, 9], "s": "Allow only an administrator to open user_view.php.", "p": 5, "paperPage": 4, "endPage": 5, "notes": {"5": 52, "9": 84}, "hint": "Read the login code on page 4 and the task on page 5.", "related": 9}, {"n": "A 5(b)", "m": 6, "c": [5, 9], "s": "Log out when the user follows index.php?page=home&logout.", "p": 6, "paperPage": 4, "endPage": 5, "notes": {"5": 53, "9": 80}, "hint": "Read the login code on page 4 and the task on page 5.", "related": 9}, {"n": "B 1", "m": 15, "c": [2, 4, 5], "s": "Build two pages to identify the longest patient name and its length.", "p": 7, "paperPage": 6, "notes": {"2": 47, "4": 38, "5": 30}}, {"n": "B 2", "m": 15, "c": [2, 4, 5], "s": "Build the Kelab Usahawan KPPIM signup page in HTML and PHP. Do not store the data in a database.", "p": 8, "paperPage": 6, "endPage": 7, "notes": {"2": 47, "4": 68, "5": 28}}]}, {"i": 3, "t": "February 2025", "kind": "Final exam", "m": "100", "qs": [{"n": "A 1(a)", "m": 8, "c": [1], "s": "Describe the four networks and distinguish who can use them or what area they cover.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 8}}, {"n": "A 1(b)", "m": 10, "c": [1], "s": "Identify four cloud applications for teaching and learning during the 2020 to 2022 Movement Control Order.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 89}}, {"n": "A 2(a)", "m": 6, "c": [2], "s": "Reproduce the table headed Namapelajar, Namabapa, Umur in HTML.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 42}}, {"n": "A 2(b)", "m": 6, "c": [2], "s": "Write the HTML and CSS for the centred page in Figure 1.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"2": 82}}, {"n": "A 3(a)", "m": 8, "c": [3], "s": "Store the four values separately and reproduce the sample in the browser.", "p": 3, "paperPage": 3, "slot": 1, "notes": {"3": 24}}, {"n": "A 3(b)", "m": 10, "c": [3], "s": "Write and call a JavaScript function to display \"Name: Sharaf\".", "p": 3, "paperPage": 3, "slot": 2, "notes": {"3": 34}}, {"n": "A 4(a)", "m": 6, "c": [2], "s": "Reproduce the table headed Bilangan Kanak-kanak dan Keluarga Bawah 7 tahun 2023 in HTML.", "p": 4, "paperPage": 3, "notes": {"2": 44}}, {"n": "A 4(b)", "m": 6, "c": [2, 3], "s": "Build the page in Figure 2 using HTML and JavaScript.", "p": 5, "paperPage": 3, "notes": {"2": 11, "3": 60}, "related": 2}, {"n": "A 5(a)", "m": 4, "c": [4], "s": "Display the two rows from a PHP multidimensional array.", "p": 6, "paperPage": 4, "slot": 1, "notes": {"4": 38}}, {"n": "A 5(b)", "m": 6, "c": [4], "s": "Write the output of the PHP string operations in order.", "p": 6, "paperPage": 4, "slot": 2, "notes": {"4": 30}}, {"n": "B 1", "m": 15, "c": [2, 4, 5], "s": "Build the electronic news signup page in HTML and PHP. Do not store the data in a database.", "p": 7, "paperPage": 5, "notes": {"2": 47, "4": 68, "5": 28}}, {"n": "B 2", "m": 15, "c": [2], "s": "Draw a checkout wireframe with billing, delivery and payment details.", "p": 8, "paperPage": 5, "notes": {"2": 91}}]}, {"i": 4, "t": "July 2025", "kind": "Final exam", "m": "100", "qs": [{"n": "A 1(a)", "m": 8, "c": [1], "s": "Define the Internet, web standards, a web server and a CMS.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 30}}, {"n": "A 1(b)", "m": 10, "c": [1], "s": "Identify five differences between a web browser and a web application.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 77}}, {"n": "A 2(a)", "m": 6, "c": [2], "s": "Define HTML, CSS and web development.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 94}}, {"n": "A 2(b)", "m": 6, "c": [2], "s": "State three principles of good web design.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"2": 89}}, {"n": "A 3(a)", "m": 8, "c": [6], "s": "Write four SQL statements to create, read, update and delete a Students record.", "p": 3, "paperPage": 2, "notes": {"6": 50}}, {"n": "A 3(b)", "m": 10, "c": [6], "s": "Show the name and major of each student enrolled in semester 2025S1.", "p": 4, "paperPage": 2, "notes": {"6": 52}}, {"n": "A 4(a)", "m": 4, "c": [7], "s": "Explain how a framework reduces the work of building a web application.", "p": 5, "paperPage": 3, "slot": 1, "notes": {"7": 35}}, {"n": "A 4(b)", "m": 6, "c": [7], "s": "Trace a request for a book list through the model, view and controller (MVC).", "p": 5, "paperPage": 3, "slot": 2, "notes": {"7": 24}}, {"n": "A 5(a)", "m": 6, "c": [9], "s": "Identify three risks in a search form and match each risk to a control.", "p": 6, "paperPage": 3, "slot": 1, "notes": {"9": 70}}, {"n": "A 5(b)", "m": 6, "c": [9], "s": "Describe one secure coding practice for each of the three vulnerabilities.", "p": 6, "paperPage": 3, "slot": 2, "notes": {"9": 68}}, {"n": "B 1", "m": 15, "c": [3], "s": "Validate the given registration form. Compare JavaScript with jQuery and recommend one for a larger project.", "p": 7, "paperPage": 4, "notes": {"3": 54}}, {"n": "B 2", "m": 15, "c": [3, 4], "s": "Build a result analyser for one name and five marks. Show every mark, the total, average and grade.", "p": 8, "paperPage": 5, "notes": {"3": 27, "4": 38}, "hint": "The paper allows JavaScript or PHP. The suggested scheme uses JavaScript.", "related": 4}]}, {"i": 5, "t": "February 2026", "kind": "Final exam", "m": "100", "qs": [{"n": "A 1(a)", "m": 8, "c": [1, 2], "s": "Identify four things an author can do with HTML.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 123, "2": 5}, "related": 1}, {"n": "A 1(b)", "m": 10, "c": [1], "s": "Name five web content management systems.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 97}}, {"n": "A 2(a)", "m": 6, "c": [2], "s": "Briefly describe the six parts of a web page.", "p": 1, "paperPage": 2, "slot": 3, "notes": {"2": 91}}, {"n": "A 2(b)", "m": 6, "c": [2], "s": "Name six tools for client-side development.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 99}}, {"n": "A 3(a)", "m": 8, "c": [6], "s": "Use PHP to create a MySQL database, handle errors and close the connection.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"6": 48}}, {"n": "A 3(b)", "m": 10, "c": [6], "s": "Write add.php to insert the four User Entry fields in Figure 1.", "p": 3, "paperPage": 2, "notes": {"6": 50}}, {"n": "A 4(a)", "m": 4, "c": [7], "s": "Complete the Employee controller so its index method displays the profile.", "p": 4, "paperPage": 3, "notes": {"7": 20}}, {"n": "A 4(b)", "m": 6, "c": [7], "s": "Draw the MVC flow from the browser to Employee and back to the browser.", "p": 5, "paperPage": 3, "notes": {"7": 19}}, {"n": "A 5(a)", "m": 6, "c": [9], "s": "Assess one risk of clear-text traffic and explain two controls.", "p": 6, "paperPage": 3, "slot": 1, "notes": {"9": 95}}, {"n": "A 5(b)", "m": 6, "c": [9], "s": "Assess one file upload risk and explain two controls.", "p": 6, "paperPage": 3, "slot": 2, "notes": {"9": 102}}, {"n": "B 1", "m": 15, "c": [2, 4, 5], "s": "Build both bicycle rental pages. Charge RM10 per late hour for Basic and Advanced only.", "p": 7, "paperPage": 4, "notes": {"2": 56, "4": 44, "5": 30}}, {"n": "B 2", "m": 15, "c": [2, 3], "s": "Update the list, maximum and running total every time the user sends a number.", "p": 8, "paperPage": 5, "endPage": 6, "notes": {"2": 54, "3": 52}}]}, {"i": 6, "t": "July 2026", "kind": "Final exam", "m": "100", "qs": [{"n": "A 1(a)", "m": 8, "c": [1], "s": "Define URL, HTTP, HTTPS and web application.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 38}}, {"n": "A 1(b)", "m": 10, "c": [1], "s": "Identify five categories of web applications.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 55}}, {"n": "A 2(a)", "m": 6, "c": [2, 3], "s": "Define JavaScript, an HTML element and an HTML attribute.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 21, "3": 15}}, {"n": "A 2(b)", "m": 6, "c": [2], "s": "State three HTML text formatting elements.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"2": 25}}, {"n": "A 3(a)", "m": 8, "c": [6], "s": "Create library_books with the four fields in the paper.", "p": 3, "paperPage": 2, "slot": 1, "notes": {"6": 49}}, {"n": "A 3(b)", "m": 10, "c": [6], "s": "Write the five products queries in the requested order.", "p": 3, "paperPage": 2, "slot": 2, "notes": {"6": 52}}, {"n": "A 4(a)", "m": 4, "c": [2, 7], "s": "Give four examples of web application frameworks.", "p": 4, "paperPage": 3, "slot": 1, "notes": {"2": 100, "7": 34}}, {"n": "A 4(b)", "m": 6, "c": [7], "s": "Explain three challenges of using a framework for a small corporate profile site.", "p": 4, "paperPage": 3, "slot": 2, "notes": {"7": 36}}, {"n": "A 5(a)", "m": 6, "c": [9], "s": "Classify three web vulnerabilities and relate them to the university login page.", "p": 5, "paperPage": 3, "slot": 1, "notes": {"9": 32}}, {"n": "A 5(b)", "m": 6, "c": [9], "s": "Assess three possible malware types in the attachment scenario.", "p": 5, "paperPage": 3, "slot": 2, "notes": {"9": 14}}, {"n": "B 1", "m": 15, "c": [2, 3], "s": "Build a BMI calculator. Read kilograms and metres, reject invalid input and show the result and category.", "p": 6, "paperPage": 4, "notes": {"2": 54, "3": 54}}, {"n": "B 2", "m": 15, "c": [2, 4, 5], "s": "Build a student registration form. Require all four fields, submit by POST and show the details or an error.", "p": 7, "paperPage": 5, "notes": {"2": 49, "4": 68, "5": 28}}]}, {"i": 7, "t": "May 2020", "kind": "Test 1", "m": "50", "qs": [{"n": "1", "m": 8, "c": [1, 2], "s": "Describe the function of each web technology.", "p": 1, "paperPage": 1, "slot": 1, "notes": {"1": 77, "2": 5}, "draftId": "1"}, {"n": "2(a)", "m": 6, "c": [2], "s": "Identify and explain three elements in the UiTM Vision page.", "p": 1, "paperPage": 1, "slot": 2, "notes": {"2": 21}, "draftId": "2"}, {"n": "2(b)", "m": 5, "c": [2], "s": "Place the UiTM logo above the heading.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 18}, "draftId": "3"}, {"n": "3(a)", "m": 4, "c": [3], "s": "Explain how JavaScript makes a page interactive.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"3": 17}, "draftId": "4"}, {"n": "4", "m": 4, "c": [3], "s": "Load the specified jQuery file in the document head.", "p": 3, "paperPage": 2, "slot": 1, "notes": {"3": 66}, "draftId": "5"}, {"n": "5", "m": 6, "c": [3], "s": "Convert USD to MYR with changeUSDtoMYR(usd).", "p": 3, "paperPage": 2, "slot": 2, "notes": {"3": 35}, "draftId": "6"}, {"n": "6(a)", "m": 4, "c": [4], "s": "Store the four parts of the address in PHP variables.", "p": 4, "paperPage": 2, "slot": 1, "notes": {"4": 15}, "draftId": "7"}, {"n": "6(b)", "m": 4, "c": [4], "s": "Use the address variables to display three lines.", "p": 4, "paperPage": 2, "slot": 2, "notes": {"4": 30}, "hint": "Use the address variables from Question 6(a).", "draftId": "8", "endPage": 3}, {"n": "7", "m": 5, "c": [4], "s": "Define printFullName($fname, $lname) and print only the first argument.", "p": 5, "paperPage": 3, "slot": 1, "notes": {"4": 57}, "draftId": "9"}, {"n": "8", "m": 4, "c": [4], "s": "Replace Berpuasa with Hari Raya.", "p": 5, "paperPage": 3, "slot": 2, "notes": {"4": 31}, "draftId": "10"}]}, {"i": 8, "t": "Semester 20252 / May 2025", "kind": "Test 1", "m": "80", "qs": [{"n": "1(a)", "m": 6, "c": [1], "s": "Define the Internet, intranet and extranet.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 8}}, {"n": "1(b)", "m": 4, "c": [1, 2], "s": "Identify the terms for the four descriptions in order.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 32, "2": 91}}, {"n": "2(a)", "m": 5, "c": [2], "s": "Explain how to specify colours in HTML.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 34}}, {"n": "2(b)", "m": 2, "c": [2], "s": "Write the two CSS rules in Figure 1.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"2": 79}}, {"n": "2(c)", "m": 3, "c": [2], "s": "Reproduce the table headed Name, Age in HTML.", "p": 3, "paperPage": 3, "notes": {"2": 42}}, {"n": "2(d)", "m": 20, "c": [2], "s": "Recreate the Customer Care Form. Send it to success.php by POST.", "p": 4, "paperPage": 3, "notes": {"2": 49}}, {"n": "3(a)", "m": 10, "c": [3], "s": "Store the four values separately and reproduce the sample in the browser.", "p": 5, "paperPage": 4, "slot": 1, "notes": {"3": 24}}, {"n": "3(b)", "m": 5, "c": [3], "s": "Calculate the average of three scores and display it in a paragraph using innerHTML.", "p": 5, "paperPage": 4, "slot": 2, "notes": {"3": 52}}, {"n": "4(a)", "m": 5, "c": [4], "s": "Display the two rows from a PHP multidimensional array without a loop.", "p": 6, "paperPage": 4, "notes": {"4": 38}}, {"n": "4(b)", "m": 10, "c": [4], "s": "Write the output of the PHP string operations in order.", "p": 7, "paperPage": 5, "notes": {"4": 30}}, {"n": "4(c)", "m": 10, "c": [4], "s": "Write a PHP function to convert MYR to Thai baht at the given rate.", "p": 8, "paperPage": 5, "notes": {"4": 58}}]}, {"i": 9, "t": "Semester 20254 / December 2025", "kind": "Test 1", "m": "80", "qs": [{"n": "1(a)", "m": 6, "c": [1], "s": "Define the Internet, web standards and a web server.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 30}}, {"n": "1(b)", "m": 4, "c": [1], "s": "Name four content management systems.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 97}}, {"n": "2(a)", "m": 5, "c": [2], "s": "Describe five parts of a web page.", "p": 1, "paperPage": 2, "slot": 3, "notes": {"2": 91}}, {"n": "2(b)", "m": 2, "c": [2], "s": "Write the HTML and CSS for the centred page in Figure 1.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 82}}, {"n": "2(c)", "m": 3, "c": [2], "s": "Reproduce the table headed Nama Pelajar, Nama Bapa, Umur in HTML.", "p": 2, "paperPage": 3, "slot": 2, "notes": {"2": 42}}, {"n": "2(d)", "m": 20, "c": [2, 4, 5], "s": "Build the electronic news signup page in HTML and PHP. Do not store the data in a database.", "p": 3, "paperPage": 3, "notes": {"2": 49, "4": 68, "5": 30}}, {"n": "3(a)", "m": 10, "c": [3], "s": "Store the four values separately and reproduce the sample in the browser.", "p": 4, "paperPage": 4, "slot": 1, "notes": {"3": 24}}, {"n": "3(b)", "m": 5, "c": [3], "s": "Write and call a JavaScript function to display \"Name: Shamal\".", "p": 4, "paperPage": 4, "slot": 2, "notes": {"3": 34}}, {"n": "4(a)", "m": 5, "c": [4], "s": "Display the two rows from a PHP multidimensional array without a loop.", "p": 5, "paperPage": 5, "notes": {"4": 38}}, {"n": "4(b)", "m": 10, "c": [4], "s": "Write the output of the PHP string operations in order.", "p": 6, "paperPage": 5, "notes": {"4": 30}}, {"n": "4(c)", "m": 10, "c": [5, 9], "s": "Use the session role to redirect administrators and all other users.", "p": 7, "paperPage": 5, "notes": {"5": 52, "9": 84}, "related": 9}]}, {"i": 10, "t": "Semester 20262 / May 2026", "kind": "Test 1", "m": "80", "qs": [{"n": "1(a)", "m": 6, "c": [1], "s": "Define a web browser, a web server and HTTP.", "p": 1, "paperPage": 2, "slot": 1, "notes": {"1": 32}}, {"n": "1(b)", "m": 4, "c": [1, 2], "s": "Identify the terms for the four descriptions in order.", "p": 1, "paperPage": 2, "slot": 2, "notes": {"1": 95, "2": 111}}, {"n": "2(a)", "m": 4, "c": [2], "s": "Explain internal CSS and external CSS.", "p": 1, "paperPage": 2, "slot": 3, "notes": {"2": 82}}, {"n": "2(b)", "m": 5, "c": [2], "s": "Style the .alert-box class as a warning.", "p": 2, "paperPage": 2, "slot": 1, "notes": {"2": 79}}, {"n": "2(c)", "m": 3, "c": [2], "s": "Make the banner image a link to the UiTM website.", "p": 2, "paperPage": 2, "slot": 2, "notes": {"2": 17}}, {"n": "2(d)", "m": 18, "c": [2], "s": "Create the event registration page and POST the form to register.php.", "p": 3, "paperPage": 3, "notes": {"2": 49}}, {"n": "3(a)(i)", "m": 3, "c": [3], "s": "List three ways to include JavaScript in HTML.", "p": 4, "paperPage": 4, "slot": 1, "notes": {"3": 44}}, {"n": "3(a)(ii)", "m": 2, "c": [3], "s": "Give one reason to put a script near the end of the body.", "p": 4, "paperPage": 4, "slot": 2, "notes": {"3": 44}}, {"n": "3(b)", "m": 10, "c": [3], "s": "Write calculateTotal(price, quantity) and show the total in the receipt div using innerHTML.", "p": 5, "paperPage": 4, "slot": 1, "notes": {"3": 52}}, {"n": "4(a)", "m": 4, "c": [4], "s": "List the four scalar types in PHP.", "p": 5, "paperPage": 5, "slot": 2, "notes": {"4": 16}}, {"n": "4(b)", "m": 1, "c": [4], "s": "What does a control structure do?", "p": 6, "paperPage": 5, "slot": 1, "notes": {"4": 43}}, {"n": "4(c)", "m": 10, "c": [4], "s": "Assign a score of 75 and display the correct grade.", "p": 6, "paperPage": 5, "slot": 2, "notes": {"4": 44}}, {"n": "4(d)", "m": 10, "c": [4], "s": "Use a loop to show the 5 times table from 1 to 10, one equation per line.", "p": 7, "paperPage": 5, "notes": {"4": 50}}]}];
const $=s=>document.querySelector(s), main=$('main'), modal=$('#dialog');
const paths={
scheme:"M7 3h10l3 3v15H5V3h2m1 9 3 3 5-6",
notes:"M12 6c-3-2-7-3-10-2v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15",
labs:"m9 3 6 0m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8",
practice:"M14 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-9M17 3l4 4-11 11-5 1 1-5zM14 6l4 4",
papers:"M7 3h9l4 4v14H5V3h2m8 0v5h5M9 12h7m-7 4h5",
assess:"M8 5H4v16h16V5h-4M8 3h8v4H8zm0 11 3 3 5-6",
sun:"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1m0-14-1 1M6 18l-1 1M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0",
moon:"M21 14A9 9 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z",help:"M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0m7-3a3 3 0 1 1 5 2.3q-2 1-2 2.7m0 3h.01",
search:"M17 17l5 5M3 10.5a7.5 7.5 0 1 0 15 0 7.5 7.5 0 1 0-15 0",bookmark:"M6 3h12q1 0 1 1v17l-7-4-7 4V4q0-1 1-1Z",
grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",list:"M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5",
next:"M4 12h16m-6-6 6 6-6 6",back:"M20 12H4m6-6-6 6 6 6",close:"m6 6 12 12M6 18 18 6",
download:"M3 16v5h18v-5M12 3v13m-5-5 5 5 5-5",external:"M14 3h7v7M10 14 21 3M10 5H4v15h15v-6",
globe:"M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0m0 0h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z",
layout:"M2 4h20v16H2zM2 9h20M9 9v11M6 6.5h.1",
code:"m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
server:"M3 4h18v6H3zm0 10h18v6H3zM6 7h1m-1 10h1M16 7h2m-2 10h2",
sync:"M3 11a9 9 0 0 1 15-6l3 3m0-6v6h-6m6 5a9 9 0 0 1-15 6l-3-3m0 6v-6h6",
db:"M4 6a8 3.5 0 1 0 16 0 8 3.5 0 1 0-16 0V18a8 3.5 0 0 0 16 0V6M4 12a8 3.5 0 0 0 16 0",
stack:"m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
api:"M9 2h6v6H9zm3 6v4m-7 4v-4h14v4M2 16h6v6H2zm14 0h6v6h-6z",
shield:"m12 2 9 4c0 8-2 12-9 16C5 18 3 14 3 6zM8 12l3 3 5-6"
};
const icon=(n,w=21)=>`<svg aria-hidden="true" height="${w}" width="${w}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="${paths[n]}"/></svg>`;
const chapters=[
['Web Technology','Internet, HTTP and web servers','globe','dcf2ed','00705f',1,31,'How does a web page reach you?','The browser asks a server for a resource. The server sends a response with a status code and, when needed, a body. The browser reads the HTML and requests linked files such as CSS.','Open the Student Hub homepage. A successful HTML request can still leave the page unstyled if the request for its stylesheet fails.','GET /index.html HTTP/1.1\nHost: localhost','Which component sends this GET request?',['Web server','Browser','Database'],1,'The browser acts as the client. The server responds.','url request response cloud cms'],
['Client-Side Development','HTML, CSS and responsive layouts','layout','e4edff','335dba',2,105,'Make a form fit a phone','HTML gives a form its structure. CSS controls how it fits the screen. Keep related labels and inputs together and let the layout change when space runs out.','A fixed 600-pixel field will be too wide for a 360-pixel phone. A flexible field can shrink with its container.','input {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: 600px;\n}','What makes this input shrink within a narrow parent?',['width: 100%','max-width: 600px alone','A larger font'],0,'The percentage follows the parent width. The maximum stops it growing past 600 pixels.','client side web development bootstrap form media queries'],

['JavaScript','DOM, events and form validation','code','fff0c9','905400',3,57,'Stop an incomplete registration','When a user submits a form, check the input before continuing. Read a checkbox with .checked. Its value alone does not tell you whether the user selected it.','Fill in the other fields. Leave the terms box unticked, then submit. Check that the form stops. Tick it and submit again. The message should disappear.','function validateForm() {\n  const box = document.getElementById("terms");\n  const error = document.getElementById("termsError");\n  error.textContent = box.checked ? "" : "Please accept the terms.";\n  return box.checked;\n}','Which property tells you if a checkbox is selected?',['.value','.textContent','.checked'],2,'Use .checked for a true or false answer. Return the result of validateForm() when the form is submitted.','js validateform checkbox innerhtml textcontent jquery javascript'],
['Web Programming Basics','PHP, conditions and functions','server','f1e9ff','7046b1',4,44,'Test both sides of a condition','PHP runs on the server. A condition chooses which branch to run. The browser receives the output.','Suppose 50 is the pass mark. Compare 49 and 50. If you write > 50, a mark of exactly 50 will fail.','function grade($mark) {\n  return $mark >= 50 ? "PASS" : "FAIL";\n}','What should grade(50) return?',['PASS','FAIL','No value'],0,'The operator >= includes the boundary.','php arrays if else loop'],
['Web Techniques','Cookies, sessions and AJAX','sync','ffebe3','a14725',5,50,'Remember a signed-in user','Each HTTP request is separate. A session lets the server retrieve information from an earlier request. A session cookie usually carries the session ID.','After a successful login, keep the account ID in the session. The next page starts the session before reading that ID.','session_start();\n$userId = $_SESSION["user_id"] ?? null;','Where does PHP usually keep the session data?',['In the page heading','On the server','In the URL'],1,'The browser normally carries the session ID. The server looks up the session data.','state post get session_start()'],
['Web Databases','SQL, MySQL and CRUD operations','db','def3fc','056388',6,52,'Choose which rows to return','SELECT names the columns to display. FROM identifies the table. WHERE limits the rows.','A registration list contains students from several programmes. Return only the names of CS240 students. Check that a student from another programme does not appear.',"SELECT name\nFROM students\nWHERE programme = 'CS240';",'Which clause limits the rows returned?',['SELECT','FROM','WHERE'],2,'WHERE filters the rows. SELECT identifies the columns.','database sql joins mysqli relational primary key'],

['Framework','MVC, routing and CodeIgniter','stack','e6eafe','4659ae',8,19,'Follow a request through MVC','A route directs the request to a controller. The controller can ask a model for data, then pass it to a view. The view builds the page the user sees.','For a campus club, /events can show a list of activities. The controller asks the model for the events and sends them to a view.',"$routes->get('/events', 'Club::events');",'Which component usually prepares the HTML for display?',['Controller','View','Model'],1,'The view presents the output. The controller coordinates the request.','ci4 code igniter basecontroller php object oriented oop'],
['Web Services','REST, JSON, XML and SOAP','api','dbf5ec','126e58',7,38,'Request the last seat in a class','A REST API uses resources and HTTP methods. A GET request can read availability. A POST request can ask to create a registration.','Two students see one seat left. The server must check availability when each request arrives. Once the first booking succeeds, show “Class full” to the second student.','GET /classes/A1\nPOST /classes/A1/registrations','Which action should reserve the seat?',['The server accepting the registration','Opening the list of classes','Refreshing the available seats'],0,'Reading availability does not reserve a seat. The server must accept the registration.','api service wsdl uddi rpc class registration ajax fetch'],
['Web Security','Access control and input validation','shield','fbe5ee','933864',9,70,'Check the request on the server','Browser checks help people correct mistakes. The server must still validate the data and check that the signed-in user has permission to perform the action.','A customer can edit their own booking. Before saving a change, compare the signed-in account with the owner of the booking.','Signed in? → Owns this booking? → Validate changes → Save','Who should decide whether a customer can edit a booking?',['The visible menu','The browser alone','The server'],2,'The server checks the account and permissions before changing a record.','authfilter authentication login permissions testing sessions']
];
// Each range is explicit. Term breaks do not advance the teaching week.
const term = [
 ['2026-09-28','2026-10-04',1,1],['2026-10-05','2026-10-11',2,0],
 ['2026-10-12','2026-10-18',3,2],['2026-10-19','2026-10-25',4,3],
 ['2026-10-26','2026-11-01',5,4],['2026-11-02','2026-11-08',6,5],
 ['2026-11-09','2026-11-15',7,6],['2026-11-16','2026-11-22',8,0],
 ['2026-11-23','2026-11-29',9,0],['2026-11-30','2026-12-06',10,8],
 ['2026-12-07','2026-12-13',11,9],['2026-12-14','2026-12-20',12,0],
 ['2026-12-28','2027-01-03',13,0],['2027-01-04','2027-01-10',14,0]
];
function malaysiaDay(date=new Date()){
 const bits=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
 const parts=Object.fromEntries(bits.map(x=>[x.type,x.value]));
 return [parts.year,parts.month,parts.day].join('-')
}
function termNow(day=malaysiaDay()){return term.find(a=>day>=a[0]&&day<=a[1])}
function dayLabel(d){return new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}).format(new Date(d+'T00:00:00Z'))}
function spanLabel(slot){
 const a=dayLabel(slot[0]).split(' '),b=dayLabel(slot[1]).split(' ');
 return a.slice(0,a[2]!==b[2]?3:a[1]!==b[1]?2:1).join(' ')+' – '+b.join(' ')
}
function noSlot(day){
 if(day<'2026-09-28')return 'Before teaching starts';
 if(day>'2027-01-10')return 'Outside the teaching weeks';
 return 'Teaching break';
}
const sections={notes:['Lecture notes','Notes'],labs:['Labs','Labs'],practice:['Practice','Practice'],papers:['Past papers','Papers'],assess:['Assessments','Tasks']};
const ESC=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const key='ict600.design.v2';let prefs={saved:[],layout:'grid',last:0,dark:false,size:1};
try{const old=JSON.parse(localStorage.getItem(key)||'{}');for(const k of Object.keys(prefs))if(k in old)prefs[k]=old[k]}catch{}
let toastTimer;
function say(s){$('#toast').textContent=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').textContent='',2400)}
function store(){try{localStorage.setItem(key,JSON.stringify(prefs));return true}catch{say('Not saved. Changes will last until you close this page.');return false}}
const tool=(id,k,msg,cls='')=>`<button class="ico ${cls}" ${id} aria-label="${msg}" title="${msg}">${icon(k)}</button>`;
const link=(s,d,cls='btn')=>`<a class="${cls}" href="#${d}">${s} ${icon('next',18)}</a>`;
const heading=(title,desc,k='ICT600')=>`<div class="lead"><span class="kicker">${k}</span><h1>${title}</h1><p class="subtle">${desc}</p></div>`;
const fmt=n=>String(n).padStart(2,'0');
function setMode(){document.documentElement.classList.toggle('dark',prefs.dark);const m=$('#theme');m.innerHTML=icon(prefs.dark?'sun':'moon');m.title=prefs.dark?'Switch to light mode':'Switch to dark mode';m.setAttribute('aria-label',m.title)}
setMode();
$('#theme').onclick=()=>{prefs.dark=!prefs.dark;setMode();store()};
$('#help').innerHTML=icon('help');$('#help').title="Help";$('#help').setAttribute('aria-label','Help');
function showDialog(title,txt){modal.innerHTML=`<div class="split pad"><h2 id="dt">${title}</h2>${tool('id="x"','close','Close')}</div>${txt}`;modal.showModal();$('#x').onclick=()=>modal.close()}
$('#help').onclick=()=>{showDialog('Using the hub',`<p>Search by chapter name or topic. Select the bookmark to save it. Open a chapter to read the example or download the full lecture notes.</p><p class="gap">Your lecturer releases lab guides during class. Open Labs to see which guides are available. You can use all nine chapters and practice questions at any time.</p><p class="gap">If your browser blocks a PDF tab, use Download and open the file on your device.</p><button class="btn gap" id="wipe">Clear my reading preferences</button>`);
$('#wipe').onclick=()=>{if(confirm('Clear bookmarks, reading settings, and recent notes on this device?')){try{localStorage.removeItem(key)}catch{} location.reload()}}};
function bookmark(n){let on=prefs.saved.includes(n);return tool(`data-save="${n}" aria-pressed="${on}"`,'bookmark',`${on?'Unsave':'Save'} Chapter ${n}`,'bookmark'+(on?' active':''))}
let query='',onlySaved=false,scrollPos=0;
const labChap=s=>Number(s.match(/\d+/)[0]);
function grid(){
 let s=query.trim().toLowerCase().replace(/chapter\s*0?(\d)/,'chapter $1'),j=0;
 const nodes=chapters.map((c,i)=>{
 let n=i+1;
 if(onlySaved&&!prefs.saved.includes(n))return '';if(/^lab\s*0?[1-9]$/.test(s)){if(!hasGuide(c[5])||labChap(s)!==c[5])return '';s='lab '+c[5]}
 let hay=`chapter ${n} ${fmt(n)} ${c[0]} ${c[1]} ${c[7]} ${c[8]} ${c[15]} ${hasGuide(c[5])?'lab '+c[5]:''}`.toLowerCase();
 if(!s.split(/\s+/).every(t=>t==='js'?n===3:t==='json'?n===8:hay.includes(t)))return '';j++;
 return `<article class="tile" style="--ib:#${c[3]};--if:#${c[4]}"><div class="row"><span class="iconbox">${icon(c[2],26)}</span><span class="kicker">Chapter ${fmt(n)}</span></div><div class="caption"><h2><a href="#notes/${n}">${c[0]}</a></h2><p>${c[1]}</p></div>${bookmark(n)}<span class="go">${icon('next',19)}</span></article>`
 }).join('');
 $('#cards').className='grid '+prefs.layout;$('#cards').innerHTML=nodes||`<div class="empty"><h2>${onlySaved&&!prefs.saved.length?'No saved chapters yet':'No matching chapters'}</h2><p class="gap">${onlySaved&&!prefs.saved.length?'Select the bookmark beside a chapter to keep it here.':'Try HTML, JavaScript or a chapter number.'}</p><button class="btn" id="reset">Show all chapters</button></div>`;
 $('#status').textContent=`${j} chapter${j==1?'':'s'}`;$('#sc').textContent=prefs.saved.length;
}

function search(s,v=''){return `<div class="search">${icon('search',22)}<input id="search" autocomplete="off" spellcheck="false" aria-label="${s}" placeholder="${s}" value="${ESC(v)}">${tool('id="clear"','close','Clear search')}</div>`}
function attachSearch(cb){let a=$('#search'),b=$('#clear');function change(){b.style.display=a.value?'flex':'none';cb(a.value)}a.oninput=change;b.onclick=()=>{a.value='';change();a.focus()};change()}
function library(){
 let n=prefs.last;
 main.innerHTML=`<section class="hero">${$('#art').innerHTML}<span class="kicker">Web Technology and Application</span><h1>Lecture notes</h1>${search('Search chapters or topics',query)}</section>${n&&chapters[n-1]?link('Last opened: Chapter '+n+' · '+chapters[n-1][0],'notes/'+n,'again'):''}
 <div class="bar split"><div class="tabs"><button class="tab" id="all"><span class="tab-label">All chapters</span><span class="count">9</span></button><button class="tab" id="saved"><span class="tab-label">Saved</span><span id="sc" class="count"></span></button></div><div class="seg" role="group" aria-label="Layout">${tool('id="grid"','grid','Grid view')}${tool('id="list"','list','List view')}</div></div><span id="status" role="status" class="sr"></span><div id="cards"></div>`;
 const draw=()=>{for(let [sel,v] of Object.entries({all:!onlySaved,saved:onlySaved,grid:prefs.layout=='grid',list:prefs.layout=='list'})){let a=$('#'+sel);a.classList.toggle('on',v);a.setAttribute('aria-pressed',v)} grid()};
 $('#all').onclick=()=>{onlySaved=false;draw()};$('#saved').onclick=()=>{onlySaved=true;draw()};
 for(let k of ['grid','list'])$('#'+k).onclick=()=>{prefs.layout=k;store();draw()};
 attachSearch(t=>{query=t;draw()});
}

const url=k=>docs[k]?.path;
function file(k,t,primary=false,p=1){
 const d=docs[k],href=d.path+(d.pages&&(p>1||k.startsWith('s'))?'#page='+p:'');
 return `<a class="btn ${primary?'primary':''}" href="${ESC(href)}" ${d.pages?'target="_blank" rel="noopener"':'download'}>${icon(d.pages?'external':'download',17)}${t}</a>`
}
const down=k=>`<a href="${ESC(docs[k].path)}" download class="btn">${icon('download',17)}Download · ${docs[k].size}</a>`;
function chapter(n){
 let c=chapters[n-1],l=c[5],k='n'+n;prefs.last=n;store();
 const code=ESC(c[10]).replace(/(&quot;.*?&quot;|'[^']*')|\b(function|return|const|SELECT|FROM|WHERE|GET|POST)\b|\b(checked|textContent|document|session_start|50|600px|100%)\b/g,(m,a,b)=>`<span class="${a?'token':b?'op':'key'}">${m}</span>`);
 main.innerHTML=`<a class="crumb" href="#notes">${icon('back',18)} Lecture notes</a><div class="split"><span class="kicker">Chapter ${fmt(n)}</span>${bookmark(n)}</div><h1>${c[0]}</h1>
 <div class="actions pad">${file(k,'Open lecture notes',true)}${down(k)}<small>PDF · ${docs[k].pages} pages</small></div>
 <div class="detail"><article class="panel"><div class="split pad"><span class="tag">Quick read</span><div class="row"><button class="ico" id="minus" aria-label="Smaller text">A−</button><button class="ico" id="plus" aria-label="Larger text">A+</button></div></div><section class="read"><h2>${c[7]}</h2><p>${c[8]}</p><pre><code>${code}</code></pre><div class="tint"><strong>Try this</strong><p>${c[9]}</p></div></section><div class="gap">${file(k,'See the topic on page '+c[6],false,c[6])}</div></article>
 <aside class="panel"><h2>Related activities</h2>${relatedGuide(l)}<div class="rule"></div>${link('Quick practice','practice/'+n,'btn primary')}${[2,3,4].includes(n)?`<div class="gap"><a class="btn" href="resources/examples/chapter-${n}.html">Show &amp; Tell ${icon('next',17)}</a></div>`:''}${n===8?'':`<div class="gap">${link('Past questions','practice/'+n+'/past')}</div>`}</aside></div><div class="gap split">${n>1?link('Previous chapter','notes/'+(n-1)):'<span></span>'}${n<9?link('Next chapter','notes/'+(n+1)):link('All chapters','notes')}</div>`;
 function setSize(){ $('.read').style.fontSize=prefs.size*1.1+'rem';$('#minus').disabled=prefs.size<=.9;$('#plus').disabled=prefs.size>=2}
 for(let [id,d] of [['minus',-1],['plus',1]])$('#'+id).onclick=()=>{prefs.size=Math.round((prefs.size+d*.1)*10)/10;setSize();store()};setSize()
}
let labState=null;
function hasGuide(n){return !!labState?.released?.some(r=>r.lab===n)}
function relatedGuide(n){return hasGuide(n)?`<div class="rule"></div><span class="kicker">Released lab</span><h3 class="gap pad">Lab ${fmt(n)}</h3>${labLink(n)}`:''}
const LAB_ORIGIN='https://ict600-revision-hub-v2.fairforum256.chatgpt.site';
function labLink(n){return `<a class="btn primary" target="_blank" rel="noopener" href="${LAB_ORIGIN}/api/labs/${n}/file">${icon('external',17)} Open guide</a>`}
async function request(){
 const res=await fetch(LAB_ORIGIN+'/api/labs',{cache:'no-store',credentials:'omit'});
 if(!res.ok)throw Error('The lab service is unavailable.');
 const state=await res.json();if(!Array.isArray(state.released))throw Error('The lab service is unavailable.');
 return state;
}
let labVisit=0;
async function labPage(){
 const visit=++labVisit;
 const slot=termNow(),when=slot?'Week '+slot[2]+' · '+spanLabel(slot):noSlot(malaysiaDay());
 main.innerHTML=heading('Labs',when,'Semester 20264')+'<div class="panel" role="status">Checking the current session…</div>';
 let state;try{state=await request()}catch{state=null}
 if(visit!==labVisit||!location.hash.startsWith('#labs'))return;
 labState=state;
 const serverDay=state?.date||malaysiaDay(),serverSlot=termNow(serverDay),intro=heading('Labs',serverSlot?'Week '+serverSlot[2]+' · '+spanLabel(serverSlot):noSlot(serverDay),'Semester 20264');
 if(!state){main.innerHTML=intro+`<div class="panel labhold"><h2>Lab service unavailable</h2><p class="gap">Try again shortly. Guides become available only when your lecturer releases them.</p><button id="refreshLabs" class="btn primary">Check again</button></div>`;$('#refreshLabs').onclick=labPage;return}
 const active=state.released.filter(r=>r.week===state.week),past=state.released.filter(r=>r.week!==state.week);
 const card=r=>`<article class="panel launched"><div class="split"><span class="tag">Week ${r.week} · Lab ${fmt(r.lab)}</span><small>${ESC(r.date)}</small></div><h2>${ESC(r.title)}</h2><div class="actions">${labLink(r.lab)}</div></article>`;
 main.innerHTML=intro+`<div class="stack"><h2>Current session</h2>${active.map(card).join('')||'<article class="panel"><h3>Waiting for your lecturer</h3><p class="subtle gap">No guide has been released for this week.</p></article>'}<button id="refreshLabs" class="btn">Refresh availability</button>${past.length?'<h2 class="gap">Previously released</h2>'+past.map(card).join(''):''}</div>`;
 $('#refreshLabs').onclick=labPage;
}
function assess(){
 main.innerHTML=heading('Assessments','Refer to your lecturer’s notice for dates and submission links.','Semester 20264')+`
 <section class="assessments">
 <article class="panel project"><div class="split"><span class="kicker">Group project</span><span class="tag">40%</span></div><h2>Experience Booking System</h2><div class="weights"><div>Report <strong>25%</strong></div><div>Hosted web app <strong>15%</strong></div></div><p>Use the group project brief for the report format and demonstration requirements.</p></article>
 <article class="panel"><div class="split"><span class="kicker">Individual assignment</span><span class="tag">20%</span></div><h2>Founder and Kiosk</h2><p>Use HTML, CSS and JavaScript. Match your theme and function to the last two digits of your matric number.</p></article>
 <article class="panel"><div class="split"><span class="kicker">Test</span><span class="tag">10%</span></div><h2>Practise by chapter</h2><p>Follow the topics your lecturer confirms for the test.</p>${link('Practice','practice')}</article>
 <article class="panel"><div class="split"><span class="kicker">Final exam</span><span class="tag">30%</span></div><h2>Review past papers</h2><p>Open a question paper and its suggested answer scheme.</p>${link('Past papers','papers')}</article>
 </section>`;
}
const pastItems = n => papers.slice().reverse().flatMap(b =>
 b.qs.filter(q=>q.c.includes(n)).map(q=>({b,q})))
 .sort((a,b)=>Number(a.q.related===n)-Number(b.q.related===n));
function partName(q){
 return ESC(q.n.replace(/^([AB]) (.+)$/, 'Part $1 · Question $2').replace(/^(\d.*)$/, 'Question $1'));
}
const sessionDate = b => b.t.split(' / ').pop();

function practice(n){
 if(n && location.hash.endsWith('/past') && pastItems(n).length) return pastPractice(n);
 const c=chapters[n-1];
 if(!c){
  main.innerHTML=heading('Practice','Choose a chapter for activities, flashcards or past questions.')+
   `<div class="grid study-chapters">${chapters.map(([title,desc],i)=>
    `<a class="panel study-choice" href="#practice/${i+1}">
     <div class="split"><span class="kicker">Chapter ${fmt(i+1)}</span>${icon('next',19)}</div>
     <h2>${title}</h2><p class="subtle">${desc}</p>
    </a>`).join('')}</div>
    <div class="actions gap"><a class="btn" href="practice.html">All practice modes</a><a class="btn" href="flashcards.html">All flashcards</a></div>`;
  return;
 }
 const count=pastItems(n).length;
 main.innerHTML=`<a class="crumb" href="#practice">${icon('back',17)} All chapters</a>`+
  heading(c[0],c[1],'Chapter '+fmt(n))+
  `<div class="stack">
   <a class="plain split study-choice" href="practice.html#chapter=${n}&amp;mode=wrap"><div><h2>Interactive practice</h2><p class="subtle">6 activities</p></div>${icon('next')}</a>
   ${count?`<a class="plain split study-choice" href="#practice/${n}/past"><div><h2>Past questions</h2><p class="subtle">${count} question parts · Write an answer and compare it with the suggested scheme.</p></div>${icon('next')}</a>`:''}
   <a class="plain split study-choice" href="flashcards.html#chapter=${n}"><div><h2>Flashcards</h2><p class="subtle">25 cards</p></div>${icon('next')}</a>
  </div>`;
}

function pastPractice(n){
 const items=pastItems(n);
 main.innerHTML=`<div class="past-study">
  <a class="crumb" href="#practice/${n}">${icon('back',17)} Chapter ${n} practice</a>
  <span class="kicker">Chapter ${fmt(n)} · ${chapters[n-1][0]}</span><h1>Past questions</h1>
  <div class="stepper pad">
   <button class="ico" id="prevPart" aria-label="Previous question">${icon('back')}</button>
   <select id="part" aria-label="Choose a past question">${items.map(({b,q},i)=>
    `<option value="${i}">${i+1}. ${q.related===n?"Related · ":""}${b.kind} · ${sessionDate(b)} · ${ESC(q.n)}</option>`).join('')}</select>
   <button class="ico" id="nextPart" aria-label="Next question">${icon('next')}</button>
  </div><article class="panel" id="problem"></article></div>`;
 const select=$('#part');
 function show(i){
  select.selectedIndex=i;
  $('#prevPart').disabled=i===0;
  $('#nextPart').disabled=i===items.length-1;
  const {b,q}=items[i], key='ict600.paper.draft.'+b.i+':'+(q.draftId||q.n);
  const pageLabel=q.endPage?'pp. '+q.paperPage+'–'+q.endPage:'p. '+q.paperPage;
  const paper=file('p'+b.i,'Question paper · '+pageLabel,false,q.paperPage);
  const position=q.slot?['','First','Second','Third'][q.slot]+' answer on page '+q.p:'';
  const notePage=q.notes[n], related=q.related===n;
  $('#problem').innerHTML=`<div aria-live="polite">
   <div class="split"><span class="kicker">${i+1} of ${items.length} · ${b.kind} · ${sessionDate(b)}</span><span class="tag">${q.m} ${q.m===1?'mark':'marks'}</span></div>
   <strong class="part-name">${partName(q)}</strong>
   <h2>${ESC(q.s)}</h2></div>
   ${q.hint?`<p class="subtle gap">${ESC(q.hint)}</p>`:''}
   <div class="actions gap">${paper}<a class="crumb topic-ref" href="${ESC(url('n'+n))}#page=${notePage}" target="_blank" rel="noopener">${icon('notes',17)} ${related?'Related topic · ':''}Chapter ${n} notes · p. ${notePage}</a></div>
   <label for="draft">Your answer</label><textarea id="draft" maxlength="12000" rows="6" aria-describedby="saveNote"></textarea>
   <small id="saveNote">Drafts are saved on this device.</small>
   <div class="actions gap">${file('s'+b.i,'Suggested scheme · p. '+q.p,true,q.p)}
    <div class="answer-ref">${partName(q)}${position?`<small>${position}</small>`:''}</div></div>`;
  const draft=$('#draft');
  const failed=()=>$('#saveNote').textContent='Draft unavailable. Copy your answer before leaving this question.';
  try{draft.value=localStorage.getItem(key)||''}catch{failed()}
  draft.oninput=()=>{try{localStorage.setItem(key,draft.value)}catch{failed()}};
 }
 select.onchange=()=>show(select.selectedIndex);
 $('#prevPart').onclick=()=>show(select.selectedIndex-1);
 $('#nextPart').onclick=()=>show(select.selectedIndex+1);
 show(0);
}

function paperRow(b){
 const date=sessionDate(b), term=b.t.split(' / ')[0], name=ESC(b.kind+' · '+b.t);
 return `<li class="paper-row">
  <div><strong>${date}</strong>${term!==date?`<small>${term}</small>`:''}</div>
  <a class="paper-link" href="${ESC(url('p'+b.i))}" target="_blank" rel="noopener" aria-label="Question paper · ${name}">
   ${icon('papers',17)}<span>Question<span class="long-label"> paper</span></span></a>
  <a class="paper-link scheme" href="${ESC(url('s'+b.i))}" target="_blank" rel="noopener" aria-label="Suggested scheme · ${name}">
   ${icon('scheme',17)}<span><span class="long-label">Suggested scheme</span><span class="short-label">Scheme</span></span></a>
 </li>`;
}

function exams(){
 const tests=location.hash==='#papers/tests';
 const groups=[['Final exams','Final exam','#papers'],['Test 1','Test 1','#papers/tests']];
 const selected=groups[Number(tests)];
 main.innerHTML=`<div class="paper-shelf">
  <div class="split"><h1>Past papers</h1>
   <a class="crumb pack" href="resources/ICT600-Student-Exam-Reference-Pack.zip" download>${icon('download',17)} Download all (ZIP)</a></div>
  <div class="tabs bar">${groups.map(g=>`<a class="tab ${g===selected?'on':''}" href="${g[2]}" ${g===selected?'aria-current="page"':''}><span class="tab-label">${g[0]}</span><span class="count">${papers.filter(b=>b.kind===g[1]).length}</span></a>`).join('')}</div>
  <ul class="paper-list" aria-label="${selected[0]}">${papers.filter(b=>b.kind===selected[1]).reverse().map(paperRow).join('')}</ul>
  <p class="subtle gap">The suggested answer schemes are for revision. They are not official UiTM marking schemes.</p>
 </div>`;
}

main.addEventListener('click',e=>{
 const b=e.target.closest('button'),a=e.target.closest('a');
 if(a&&a.hash.startsWith('#notes/')&&$('#cards'))scrollPos=scrollY;
 if(!b)return;
 
 if(b.dataset.save){let n=+b.dataset.save,add=!prefs.saved.includes(n);prefs.saved=add?prefs.saved.concat(n):prefs.saved.filter(x=>x!==n);
 if(store())say(add?'Chapter saved':'Removed from saved chapters');
 if($('#cards'))grid();else b.outerHTML=bookmark(n);
 const el=$('[data-save="'+n+'"]')||$('#saved');if(el)el.focus({preventScroll:true})}
 if(b.id==='reset'){query='';onlySaved=false;library();zoomMenu();$('#search').focus()}
});
function route(){
 labVisit++;
 let [section,v]=location.hash.slice(1).split('/'),n=+v;
 if(location.hash.startsWith('#chapter=')){location.replace('practice.html'+location.hash);return;}if(!Object.prototype.hasOwnProperty.call(sections,section))section='notes';if(!Number.isInteger(n)||!chapters[n-1])n=0;
 if(section==='papers'&&n){section='practice';history.replaceState(null,'','#practice/'+n+'/past')}
 main.onchange=null;
 $('#menu').innerHTML=Object.entries(sections).map(([id,l])=>`<a href="#${id}" ${id===section?'class="active" aria-current="page"':''} aria-label="${l[0]}">${icon(id,22)}<span class="wide">${l[0]}</span><span class="mob">${l[1]}</span></a>`).join('');
 document.title=(section==='notes'&&n?chapters[n-1][0]:sections[section][0])+' · ICT600 Revision Hub';
 if(section==='notes')n?chapter(n):library();else ({labs:labPage,practice,papers:exams,assess})[section](n);
 zoomMenu();main.focus({preventScroll:true});window.scrollTo(0,section==='notes'&&!n?scrollPos:0)
}
const marker=document.createElement('div');marker.style.cssText='position:absolute;top:0;left:0;width:1rem;height:0;visibility:hidden';document.body.append(marker);
function zoomMenu(){const large=innerWidth<marker.offsetWidth*19;document.documentElement.classList.toggle('large-type',large);let s=$('#search');if(s)s.placeholder=large?($('#cards')?'Search notes':'Search papers'):s.getAttribute('aria-label')}
if('ResizeObserver' in window)new ResizeObserver(zoomMenu).observe(marker);
window.addEventListener('resize',zoomMenu);zoomMenu();
let dayShown=malaysiaDay();
function updateDay(){const now=malaysiaDay();if(now!==dayShown){dayShown=now;if(location.hash.split('/')[0]==='#labs')labPage()}}
window.addEventListener('focus',updateDay);setInterval(updateDay,30000);
window.addEventListener('hashchange',route);history.scrollRestoration='manual';route();


if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
request().then(state=>{labState=state;if(location.hash.startsWith('#notes/')||location.hash===''||location.hash==='#notes')route()}).catch(()=>{});

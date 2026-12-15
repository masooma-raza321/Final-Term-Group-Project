# AICT project viva guide

## The whole project in one breath

> We made two small projects. The first is a library record book in Microsoft Access. It shows which books the library has, who borrowed them, and which ones came back. The second is a department website. It shows programs and faculty, and it checks an admission inquiry before showing a confirmation.

The two projects run separately. Open the library in Access and the website in a browser.

## 1. The library is like five notebooks

| Notebook in Access | What it holds |
| --- | --- |
| **Categories** | The type of book, such as Science or Fiction |
| **Books** | Each copy, its title, author, category, and shelf |
| **Members** | The people who can borrow books |
| **Loans** | Who took which book, when they took it, and when it is due |
| **Returns** | Which loan ended, when the book came back, and its condition |

**One story to remember.** Amina borrows a book. The librarian picks Amina and the book in **Issue Book Form**. Access saves a loan. When the book comes back, the librarian picks that loan in **Return Book Form**. Access then has both the loan and its matching return. The loan drops out of **Current Loans** but stays in the library's history.

### How this part was built

1. Create five tables in Access. A **table** is a list. A **field** is a column, such as Title. A **record** is one row, such as one book.
2. Give each row its own ID. The **primary key** is the row's own ID. A **foreign key** is an ID used to point to a row in another table. For example, Books has its own BookID and stores a CategoryID that points to Categories.
3. Tell Access which IDs go together. These connections are called **relationships**. The ERD is a picture of the five tables and their relationships. One category can have many books, and one loan can have at most one return.
4. Make **forms** so the librarian can enter information easily. Use the forms to enter sample records.
5. Save **queries** that answer questions, such as “Which books are available?” Make **reports** to show results on a page for reading or printing.

### Show it in the viva

Open **Library Management System.accdb**. Use a practice copy if you plan to enter a new loan and return.

1. In the Access Navigation Pane, open **Available Books**. Point to one available book, such as *A Brief History of Time* in the supplied sample data.
2. Open **Issue Book Form**. Use the **New (blank) record** button at the bottom. Select the book and a member. Check the issue date and due date. Move to another record to save.
3. Reopen **Current Loans**. Find the new row and read its **LoanID**. Say, “We can now see who has this copy.”
4. Open **Return Book Form**. Start a new record, select the same loan number, add the return date and condition, and move to another record to save.
5. Reopen **Current Loans** to show that the row is gone. Open **Return History** to show where it went. Finish by opening **Overdue Loans Report**.

If time is short, show an existing row in **Current Loans**, an existing row in **Return History**, and the overdue report. Explain the same story.

## 2. The website is like a department notice board

**Home** introduces the department. **Programs** shows three degrees. **Faculty** shows four sample profiles. **Admissions** has a form for questions.

### How this part was built

| File | Easy way to explain it |
| --- | --- |
| **index.html** | HTML gives the page its words, sections, pictures, and form boxes. Think of it as the page's structure. |
| **styles.css** | CSS gives the page its colors, spacing, and layout. Media queries change how items sit on a wide computer screen or a narrow phone. |
| **admissions.js** | JavaScript checks what was typed when someone presses **Submit inquiry**. It shows an error beside a field or a confirmation for valid input. |

The form asks for a full name, email, mobile number, program, and question. All five are required. The form checks the email and Pakistani mobile number format. It runs in the browser as a demo. It has no server or email service.

### Show it in the viva

1. Open **Website/index.html** in a browser. Click **Programs** and **Faculty** in the menu.
2. Make the browser window narrow. Point out how the columns turn into a single column on a phone-sized screen.
3. Click **Admissions**, then **Submit inquiry** with the boxes empty. Point out the error and where the cursor moves.
4. Enter **Example Student**, **student@example.test**, **0300 1234567**, choose **BS Interaction Design**, and type **Can I see first-year projects?**
5. Press **Submit inquiry**. Show the confirmation and the cleared fields. Explain that this confirms the browser checks worked.

## Questions you can practise

| The examiner may ask | A simple answer |
| --- | --- |
| What is a database? | An organized set of information we can store, find, and update. |
| Why did you use five tables? | Books, people, and borrowing events are different things. We store each kind once and link them using IDs. |
| What is a primary key? | The unique ID of one row. For example, BookID identifies a single book copy. |
| What is a foreign key? | An ID that points somewhere else. For example, a loan stores the BookID of the copy that was borrowed. |
| What is an ERD? | A map of the tables and the links between them. |
| How do you know a loan is overdue? | Its due date has passed and there is still no return for that loan. |
| Can the same loan be returned twice? | Access allows one return for each LoanID. It rejects a second return for the same loan. |
| What is the difference between a form, a query, and a report? | A form is for entering data. A query finds the data we ask for. A report shows the result in a readable or printable layout. |
| What does responsive mean? | The page changes its layout to fit the screen. |
| What is validation? | Checking that the required information is filled in and that values such as email and mobile number look right. |
| Do the inquiry details go to the university? | The site is a classroom demo. The confirmation means the browser checks passed. |
| Are the faculty profiles real? | They are sample profiles for the demo. The images beside them are generic placeholders. |
| How did you test it? | We checked the library's open loans and returns, tried invalid records, resized the website, and tried empty, incorrect, and valid form entries. |

## How to answer calmly

- Give one sentence, then show one example. For a foreign key, point to BookID in Loans and then BookID in Books.
- Split the demo if useful. One person can explain the tables, another can show borrowing and returning, and another can show the website. Everyone should practise the one-sentence overview and both demos once.
- Explain what you personally built, checked, or practised in your own words. If you are unsure about a detail, say what you know and show the part that demonstrates it.

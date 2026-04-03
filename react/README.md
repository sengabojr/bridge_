# 💸 Expense Tracker (React)

A simple expense tracker built with ReactJS that allows users to add and view their expenses.

## 🚀 Features

* Add expenses with:

  * Name
  * Amount
  * Category
* Display a list of all added expenses
* Automatically clears the form after submission

## 🛠️ Tech Stack

* ReactJS
* useState Hook

## 📂 Project Structure

```
src/
 ├── App.jsx
 ├── components/
 │    └── Expense.jsx
 └── index.js
```

## ⚙️ How It Works

* The app uses **useState** to manage:

  * Form input values
  * List of expenses
* When the form is submitted:

  1. The expense is added to the list
  2. The form resets to empty fields
  3. The new expense appears below the form

## ▶️ Getting Started

1. Clone the repository:

```
git clone https://github.com/sengabojr/bridge_.git
```

2. Navigate into the project:

```
cd expense-tracker
```

3. Install dependencies:

```
npm install
```

4. Start the development server:

```
npm run dev
```

## 📌 Future Improvements

* Add delete functionality
* Add edit functionality
* Calculate total expenses
* Store data in local storage

## 👨‍💻 Author

Built by Sengabo Jr.

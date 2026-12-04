# Overview

Hobben Cloud Database is a JavaScript application that uses Google Firebase Firestore to store and manage community interests and related information. The application supports CRUD operations (Create, Read, Update, and Delete) and connects related collections in the cloud. It runs locally using Node.js, with database operations executed through JavaScript test scripts.

I developed this software to strengthen my skills in cloud database integration, data management, asynchronous programming, and secure database connections. This project provides a foundation for adding persistent data storage to the Hobben web application.

[Software Demo Video](http://youtube.link.goes.here)

# Cloud Database

I use Google Firebase Firestore, a NoSQL cloud database.

The database contains two related collections: interests and communities. Communities reference interests through document IDs.

# Development Environment

I used Visual Studio Code, Node.js, npm, and GitHub to develop and manage the project.

The software was written in JavaScript, using the Firebase Admin SDK to connect to Google Cloud Firestore and perform database operations.

# Useful Websites

- [Firebase Admin SDK](https://firebase.google.com/docs/)
- [Web Site Name](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)


# Future Work

- Integrate Cloud Firestore with the Hobben Web App to enable persistent data storage;
- Expand CRUD operations to manage users, communities, and subinterests;
- Implement user authentication and improve database security.
# Expense-Tracker-ec2-apache

## ✅ **README.md**

```markdown
# 🌥️ CloudExpense Lite – Daily Expense Tracker  
A lightweight, front-end–only expense tracker built using **HTML, CSS, and JavaScript**, designed to run on **Apache2** hosted on an **AWS EC2** instance.

CloudExpense Lite allows users to **sign up, log in, log out, and manage daily expenses**, all stored securely in the browser using **localStorage** (no backend or database).  
Includes **monthly filtering** and **monthly total calculation**.

---

## 🚀 Features

### 🔐 Authentication (Front-End Only)
- User Sign Up  
- User Login  
- Logout  
- All auth data stored in `localStorage`

### 💸 Expense Management
- Add daily expenses with:
  - Date  
  - Category  
  - Amount  
- View all expenses in a clean table  
- Monthly filter (`YYYY-MM`)  
- Monthly total calculation  

### 🗄 Data Storage
- All data stored in the browser using **localStorage**
- No backend, no database required

### 🎨 User Interface
- Clean, modern, responsive UI  
- Separate sections for:
  - Login/Signup
  - Expense Dashboard  

### ☁ Hosted on AWS
- Runs on **Apache2** installed on an **AWS EC2 instance**
- Publicly accessible through EC2 public IP

---

## 📁 Project Structure

```

CloudExpense-Lite/
│
├── index.html     # Main UI
├── styles.css     # Styling
└── app.js         # Logic for auth + expense tracking

````

---

## 🛠️ Technologies Used

| Technology | Purpose |
|-----------|----------|
| **HTML5** | App structure & UI |
| **CSS3** | Styling & layout |
| **JavaScript** | App logic & localStorage |
| **AWS EC2** | Cloud hosting |
| **Apache2** | Web server |

---

## ⚙️ Installation (Local)

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/CloudExpense-Lite.git
   cd CloudExpense-Lite
````

2. Open the app:

   ```
   Double-click index.html
   ```

   or

   ```
   Open with Live Server (VS Code)
   ```

---

## ☁ Deploying on AWS EC2 + Apache2

### 1. Launch EC2 Instance

* AMI: **Amazon Linux 2**
* Type: **t2.micro (Free Tier)**
* Security Group: allow **HTTP (80)** + **SSH (22)**

### 2. Install Apache2

```bash
sudo yum update -y
sudo yum install -y httpd
sudo systemctl start httpd
sudo systemctl enable httpd
```

### 3. Upload files to `/var/www/html`

Using SCP:

```bash
scp -i your-key.pem index.html styles.css app.js ec2-user@<PUBLIC_IP>:/home/ec2-user/
```

Move them:

```bash
sudo mv /home/ec2-user/*.html /var/www/html/
sudo mv /home/ec2-user/*.css /var/www/html/
sudo mv /home/ec2-user/*.js /var/www/html/
```

### 4. Visit the app

Open:

```
http://<YOUR_EC2_PUBLIC_IP>
```

---

## 📸 Screenshots (Optional)

<img width="1920" height="1080" alt="Screenshot (7)" src="https://github.com/user-attachments/assets/518d0b2f-0272-4c1c-928c-7bac1cb5c88b" />


<img width="1920" height="1080" alt="Screenshot (8)" src="https://github.com/user-attachments/assets/e90e432a-87a3-4451-afa4-b200af55fa56" />


<img width="1920" height="1080" alt="Screenshot (9)" src="https://github.com/user-attachments/assets/62f1f850-4068-4bde-8f6a-b9970aabe422" />


<img width="1920" height="1080" alt="Screenshot (10)" src="https://github.com/user-attachments/assets/8c35196b-48fe-4d77-8b64-52d65330d698" />


<img width="1920" height="1080" alt="Screenshot (11)" src="https://github.com/user-attachments/assets/fd6bbb22-33ee-45b5-b495-79bf33e2d435" />


<img width="1920" height="1080" alt="Screenshot (12)" src="https://github.com/user-attachments/assets/e989bfad-376b-4b5d-9e65-795998d62084" />

---

## 🧩 Future Enhancements

* Expense categories dropdown
* Category-wise charts
* Export CSV
* Dark/Light mode
* Cloud backend (AWS DynamoDB / Lambda)

---

## 🤝 Contributing

Pull requests are welcome!
For major changes, open an issue first to discuss what you’d like to change.

---

## 📄 License

This project is licensed under the MIT License.

---

### ⭐ If you found this project useful, give the repository a star!

```

---

If you want, I can also:

✅ Create a **GitHub-ready project description**  
✅ Generate a **repository cover image/banner**  
✅ Write a polished **LinkedIn post** announcing your project  

Just tell me!
```


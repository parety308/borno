# 🖨️ Smart Print Queue Management System

A modern **real-time print queue dashboard** built with **React, Firebase Firestore, and Tailwind CSS**.

This system simulates a **smart print shop display and management panel**, allowing administrators to manage print jobs while customers can see the live queue on a display screen.

It is designed to represent a **real-world digital signage solution** used in printing centers, universities, libraries, and cyber cafés.

---

# 🚀 Features

### 📡 Real-Time System
- Real-time print queue updates using **Firebase Firestore**
- Live dashboard display
- Automatic job processing

### 🖥️ Dashboard Display
- Current printing job
- Upcoming queue list
- Printer availability indicator
- Live clock display
- Print pricing information

### 🔐 Admin Panel
- Secure **Admin PIN authentication**
- Start / Stop printing controls
- Update printer settings
- Change print pricing
- Control printer availability

### ⚙️ Queue Automation

The system automatically processes print jobs:

```
waiting → printing → completed
```

When a job is completed, the next job **automatically moves to printing**.

### 🎨 UI Features
- Modern **dark dashboard UI**
- Smooth transitions and hover animations
- Advertisement slider
- Queue highlighting
- Print progress bar
- Estimated waiting time display

---

# 🧠 System Workflow

```
Upload Job
     ↓
status: waiting
     ↓
Auto Start Printing
     ↓
status: printing
     ↓
Admin Completes Job
     ↓
status: completed
     ↓
Next Job Automatically Starts
```

This architecture replicates **real print shop workflows**.

---

# 🖥️ Dashboard Preview

## Printer Dashboard

Displays:

- Printer Status (Online / Offline)
- Black & White Rate
- Color Rate
- Current Printing Job
- Print Queue

Example display:

```
Currently Printing
Rahim
15 pages • BW
Price: 30 TK

█████████░░░ 75%

Queue
1 Karim
2 Sohan
3 Arif
```

---

# ⚙️ Tech Stack

### Frontend
- React.js
- Tailwind CSS
- React Icons

### Backend / Database
- Firebase Firestore (Realtime Database)

### Tools
- Vite
- Git
- GitHub

---

# 📂 Project Structure

```
src
│
├── components
│   ├── AdminMenu
│   ├── AdminModal
│   ├── AdminSettings
│   ├── Content
│   ├── Navbar
│   └── Slider
│
├── pages
│   └── HomePage.jsx
│
├── hooks
│   └── useJobManager.js
│
├── firebase
│   └── firebase.js
│
└── assets
```

The structure separates **UI components, logic, and Firebase configuration**.

---

# 🔄 Firestore Database Structure

## Collection: `print_jobs`

```
{
  clientName: "Parvez",
  pages: 15,
  price: 30,
  printType: "bw",
  status: "waiting",
  createdAt: timestamp
}
```

### Status Flow

```
waiting → printing → completed
```

---

## Collection: `settings`

```
printer_settings
{
  availability: "Online",
  bwRate: 2,
  colorRate: 5,
  adminPin: "12345"
}
```

---

# 💡 Key Functionalities

### Automatic Queue Processing
Jobs automatically move from **waiting → printing → completed**.

### Admin Authentication
Admin access is protected by a **PIN-based modal login**.

### Dynamic Pricing
Admins can modify printing rates directly from the dashboard.

### Printer Availability Control
Switch printer status between **Online / Offline**.

### Advertisement Slider
The dashboard supports **display banners or announcements**.

---

# 🧪 Example Use Case

This system can be used in:

- Print shops
- University printing labs
- Libraries
- Cyber cafés
- Service centers
- Digital display boards

---

# 🛠️ Installation

### 1️⃣ Clone the repository

```
git clone https://github.com/yourusername/print-queue-dashboard.git
```

### 2️⃣ Navigate to project

```
cd print-queue-dashboard
```

### 3️⃣ Install dependencies

```
npm install
```

### 4️⃣ Run development server

```
npm run dev
```

---

# 🔮 Future Improvements

Planned upgrades:

- Print statistics dashboard
- Completed jobs history
- File preview before printing
- QR code file upload
- Sound notifications for completed prints
- Multi-printer support
- Customer token system

---

# 👨‍💻 Author

**Parvez**

Frontend Developer | React Enthusiast

Interested in building:

- Real-time applications
- Dashboard interfaces
- UI systems
- Production-style web apps

---

# ⭐ Why This Project?

This project demonstrates:

- React component architecture
- Firebase realtime database integration
- UI dashboard design
- State management
- Real-world system workflow

It represents a **practical production-style application rather than a basic tutorial project**.

---

# 📜 License

This project is open-source and available under the **MIT License**.

---

⭐ If you like this project, consider giving it a **star on GitHub**.

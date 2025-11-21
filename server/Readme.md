
# Zelo Chat App

**Zelo** is an AI-powered chat application designed for seamless, real-time conversations. It leverages modern web technologies and provides a responsive, user-friendly interface for communication. Ideal for developers, hobbyists, or teams looking for a lightweight chat solution.

---

## **Features**

* Real-time messaging with instant updates
* User authentication and registration
* Chat rooms or individual conversations
* Responsive design for desktop and mobile
* Clean and intuitive UI with Tailwind CSS
* PWA-ready (Progressive Web App) for offline usage
* Open for extension with AI or bot integrations

---

## **Tech Stack**

* **Frontend:** React, Tailwind CSS, Vite
* **Backend:** Supabase (Authentication, Database, Real-time updates)
* **Optional AI:** OpenAI GPT integration for chat enhancement
* **PWA Features:** Service workers, offline caching

---

## **Installation & Setup**

1. **Clone the repository**

```bash
git clone https://github.com/Momanyi558/zelo.git
cd zelo
```

2. **Install dependencies (frontend)**

```bash
cd client
npm install
```

3. **Install backend dependencies (if any server functions)**

```bash
cd ../server
npm install
```

4. **Configure environment variables**
   Create a `.env` file with:

```env
VITE_SUPABASE_URL=<YOUR_SUPABASE_URL>
VITE_SUPABASE_ANON_KEY=<YOUR_SUPABASE_ANON_KEY>
OPENAI_API_KEY=<YOUR_OPENAI_KEY> (if using AI features)
```

5. **Start the development server**

```bash
cd client
npm run dev
```

Frontend should now be running at `http://localhost:5173` (Vite default).

---

## **Usage**

* Register a new account or login using your credentials
* Join a chat room or start a private conversation
* Send messages in real-time with friends, colleagues, or AI bots
* Explore offline capabilities if installed as a PWA

---

## **Project Structure**

```
/client       # React frontend with Tailwind CSS
/server       # Supabase functions / backend logic
/ai           # AI chat integration (optional)
```

---

## **Contributing**

Contributions are welcome!

* Fork the repo
* Create a feature branch (`git checkout -b feature-name`)
* Commit your changes (`git commit -m "Add feature"`)
* Push to the branch (`git push origin feature-name`)
* Open a pull request

---

## **License**

This project is licensed under the MIT License.

---

## **Contact**

**Victor Momanyi**

* GitHub: [https://github.com/Momanyi558](https://github.com/Momanyi558)
* Email: [victormomanyi558@gmail.com](mailto:victormomanyi558@gmail.com)

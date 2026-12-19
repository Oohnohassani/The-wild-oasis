<!-- ![The Wild Oasis Logo](./public/img/logo-dark.png) -->

 <img src='./public/img/logo-dark.png' alt='Pingo logo' draggable='false' style='width:250px;'>

<br/>

**The Wild Oasis** is a modern cabin booking and management application built with React and Supabase. It provides a centralized platform for managing cabin reservations, guest information, bookings, and additional services such as breakfast.

The application is designed to simplify daily hotel operations through an intuitive dashboard, efficient booking management, interactive data visualizations, and a customizable user interface with dark mode support.

### ✨ Features

#### 🏡 Cabin Management

- View all available cabins.
- Create, update, and delete cabin records.
- View cabin details, including capacity, pricing, and discounts.
- Manage cabin availability and information.

#### 📅 Booking Management

- View all reservations in one place.
- Filter and sort bookings.
- View detailed booking information.
- Track booking statuses, including unconfirmed, checked-in, and checked-out reservations.
- Manage check-in and check-out dates.
- Monitor reservation details and guest information.

#### 🥐 Additional Services

- Manage optional breakfast services.
- Track breakfast availability and guest preferences.
- Include additional services in guest reservations.

#### 👥 Guest Management

- View guest information.
- Access guest details associated with reservations.
- Keep guest records organized.

#### 📊 Dashboard & Analytics

- View an overview of business performance.
- Monitor recent bookings.
- Visualize sales and revenue statistics.
- Track occupancy rates.
- Analyze booking activity through interactive charts.

#### 🌙 Dark Mode

- Switch between light and dark themes.
- Enjoy a comfortable viewing experience in different lighting conditions.

#### ⚡ Application Reliability

- Error Boundaries for graceful error handling.
- Loading states and feedback for asynchronous operations.
- Efficient server-state management with React Query.
- Responsive and reusable UI components.

#### 🛠️ Technologies & Tools

The Wild Oasis is built using a modern React ecosystem with a focus on maintainability, performance, and efficient state management.

| Technology                       | Purpose                                                         |
| -------------------------------- | --------------------------------------------------------------- |
| **React.js**                     | Building reusable components and application interfaces.        |
| **React Query (TanStack Query)** | Server-state management, data fetching, caching, and mutations. |
| **Supabase**                     | Backend services and database management.                       |
| **React Router**                 | Client-side routing and navigation.                             |
| **Context API**                  | Managing global application state.                              |
| **Recharts**                     | Creating interactive charts and data visualizations.            |
| **date-fns**                     | Date formatting, parsing, and manipulation.                     |
| **Error Boundaries**             | Handling component rendering errors gracefully.                 |
| **CSS3**                         | Application styling and responsive layouts.                     |
| **Dark Mode**                    | Supporting light and dark application themes.                   |
| **JavaScript (ES6+)**            | Application logic and functionality.                            |
| **Git & GitHub**                 | Version control and source code management.                     |

#### 🧠 Technical Highlights

- **Server State Management:** React Query handles asynchronous data fetching, caching, mutations, and synchronization with Supabase.
- **Backend Integration:** Supabase provides database and backend functionality.
- **Global State Management:** React Context API manages shared state across application components.
- **Routing:** React Router provides seamless navigation between application pages.
- **Data Visualization:** Recharts transforms booking and revenue data into interactive visual representations.
- **Date Handling:** date-fns simplifies date calculations, formatting, and booking-related operations.
- **Error Handling:** Error Boundaries prevent component rendering errors from crashing the entire application interface.
- **Theme Customization:** Dark mode provides an alternative visual experience.

#### 🚀 Getting Started

Follow these instructions to set up The Wild Oasis on your local machine.

#### Prerequisites

Before getting started, make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- A [Supabase](https://supabase.com/) account with the required project configured.

#### 1. Clone the repository

Open your terminal and run:

```bash
git clone https://github.com/YOUR-USERNAME/wild-oasis.git
```

#### 2. Navigate to the project directory

```bash
cd wild-oasis
```

#### 3. Install dependencies

Install all project dependencies:

```bash
npm install
```

#### 4. Configure environment variables

Create a `.env` file in the root directory of the project.

Add your Supabase project credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_anon_key
```

Replace the example values with your actual Supabase project URL and public client key.

**Important:** Never commit private credentials, service role keys, or sensitive environment variables to GitHub.

#### 5. Start the development server

Run the following command:

```bash
npm run dev
```

The application should now be available at the local URL displayed in your terminal.

For example:

```text
http://localhost:5173
```

### 📁 Project Structure

The application follows a feature-oriented React project structure.

```text
wild-oasis/
│
├── public/
│   └── logo.png
│
├── src/
│   ├── context/
│   │
│   ├── features/
│   │   ├── authentication/
│   │   ├── bookings/
│   │   ├── cabins/
│   │   ├── check-in-out/
│   │   ├── dashboard/
│   │   └── settings/
│   │
│   ├── hooks/
│   │
│   ├── pages/
│   │
│   ├── services/
│   │
│   ├── styles/
│   │
│   ├── ui/
│   │
│   ├── utils/
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

_Note: This is an illustrative structure. Your actual folder and file organization may differ by the time you clone this project._

### 📈 Dashboard

The dashboard provides an overview of the application's key business metrics, helping administrators monitor reservations, revenue, and occupancy.

It uses Recharts to present booking and business data in a clear and interactive format.

### 🎯 Project Goals

The main objectives of The Wild Oasis are to:

- Simplify cabin and reservation management.
- Improve the efficiency of daily booking operations.
- Provide an organized guest management system.
- Support additional guest services such as breakfast.
- Visualize important business metrics.
- Deliver a clean, intuitive, and responsive user experience.

### 🔮 Future Improvements

Potential enhancements include:

- Online payment integration.
- Email notifications and booking confirmations.
- Guest reviews and ratings.
- Advanced reservation filtering.
- More detailed business analytics.
- Additional guest services and customizable packages.

### 👨‍💻 Author

**Abdirahman Hassani**

- GitHub: [@Oohnohassani](https://github.com/Oohnohassani)

### 📄 License

This project is developed for educational and portfolio purposes.

<p align="center">
  **The Wild Oasis — Your perfect getaway starts here.** 🌲🏡
</p>

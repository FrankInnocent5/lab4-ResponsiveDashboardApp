# Responsive Dashboard App - Lab 4

## Student Information

- **Name:** Frank I. Ruzindana
- **Student ID:** N01732325
- **Course:** CPAN 213 - Cross-Platform Mobile App Development
- **Lab:** Lab 4 - Responsive Layouts with Flexbox
- **Date:** 2025-10-17

---

## 📱 Project Description

This responsive dashboard application demonstrates advanced **Flexbox layout techniques**, **responsive design patterns**, and **platform-specific styling** in React Native.  
It adapts dynamically across phone and tablet screen sizes and handles orientation changes smoothly.

---

## ✨ Features Implemented

- Responsive grid system with dynamic breakpoints
- Dashboard widgets showing statistics and trends
- Orientation-aware layouts (portrait & landscape)
- Platform-specific styling (iOS and Android)
- Pull-to-refresh functionality
- Performance-optimized StyleSheets and shadows
- Adaptive typography and spacing system
- Tablet detection with flexible grid columns

---

## 🧰 Technologies Used

- **React Native (0.75+)**
- **React Native Orientation Locker**
- **React Native Vector Icons**
- **Flexbox Layout System**
- **JavaScript (ES6)**
- **Android Studio Emulator**

---

## ⚙️ Installation & Running

1. Clone the repository:
   ```bash
   git clone https://github.com/[YourGitHubUser]/ResponsiveDashboardApp.git
   cd ResponsiveDashboardApp
   ```

## Project Structure

src/
├── components/
│ ├── DashboardHeader.js
│ ├── ResponsiveGrid.js
│ └── widgets/
│ ├── BaseWidget.js
│ └── StatisticWidget.js
├── screens/
│ └── DashboardScreen.js
├── styles/
│ └── theme.js
└── utils/
└── responsive.js

## Responsive Breakpoints

- Small phones: < 350px
- Medium phones: 350-400px
- Large phones: 400-500px
- Tablets: 500-768px
- Large tablets: > 768px

## Grid Columns by Device

- Small: 1 column
- Medium: 2 columns
- Tablet Portrait: 2 columns
- Tablet Landscape: 3-4 columns

## Performance Notes

- All animations run at 60fps
- StyleSheet.create used for all styles
- Memoization applied where necessary
- Native driver enabled for animations

## Screenshots

See `/screenshots` folder for app images on different devices.

## Known Issues

[List any known issues or limitations]

## Future Enhancements

[List potential improvements or features to add]

// =========================
// File: js/calendar.js
// Dynamic Booking Calendar
// =========================
// ----- DOM Elements -----
// Grab every HTML element the script needs once, up front, by its id.
// (calendar grid, month label, prev/next buttons, time slot area, booking form fields, message box)
const calendarGrid = document.getElementById("calendarGrid");
const calendarMonthLabel = document.getElementById("calendarMonthLabel");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");
const selectedDateText = document.getElementById("selectedDateText");
const timeSlots = document.getElementById("timeSlots");
const bookingForm = document.getElementById("bookingForm");
const customerName = document.getElementById("customerName");
const customerService = document.getElementById("customerService");
const selectedTimeInput = document.getElementById("selectedTimeInput");
const bookingMessage = document.getElementById("bookingMessage");

// ----- Calendar State -----
// Variables that change as the user interacts:
// currentMonth/currentYear = month being displayed, selectedDate = clicked day (or null)
// selectedTime = clicked time slot ("" if none)

const today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();
let selectedDate = null; // intentionally null at first, until the user clicks a date
let selectedTime = "";

// ----- Time Slot Data -----
// The shop's hours as lists of bookable times: one list for Mon-Fri, one for Saturday.
// Sunday has no list because the shop is closed.
const weekdayTimeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];
const saturdayTimeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
];

// ----- Booked Appointments (sample data) -----
// Example booked data for practice
// formart: "YYYY-MM-DD": ["time", "time"] }. Lives in Memory only, so it resets on page refresh.
const bookedAppointments = {
  "2026-03-28": ["10:00 AM", "2:00 PM"],
  "2026-03-29": [],
}

// ----- Helper Functions -----
// Small reusable functions for names, dates, and formatting, and open/close checks.
const getMonthName = (monthIndex) => {
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
return monthNames[monthIndex];
};

const formatDateKey = (year, month, day) => {
  const safeMonth = String(month + 1).padStart(2, "0"); // month is 0-indexed, it fixed the moth to human-readable format
  const safeDay = String(day).padStart(2, "0"); // padStart ensures two digits for day, fixed day to human-readable format
  return `${year}-${safeMonth}-${safeDay}`;
};
const formatReadableDate = (year, month, day) => {
  const date = new Date(year, month, day);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

};

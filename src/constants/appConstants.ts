// Application-wide constants

// Colors
export const COLORS = {
  PRIMARY: "#2E6141",
  PRIMARY_HOVER: "#234e34",
  PRIMARY_LIGHT: "#E9F1EC",
  SECONDARY: "#4B5563",
  DANGER: "#DC2626",
  DANGER_HOVER: "#B91C1C",
  SUCCESS: "#10B981",
  WARNING: "#F59E0B",
  INFO: "#3B82F6",
  GRAY: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },
};

// Status Colors
export const STATUS_COLORS = {
  LEAD: "bg-blue-100 text-blue-800",
  CLIENT: "bg-green-100 text-green-800",
  DO_NOT_DO_BUSINESS: "bg-red-100 text-red-800",
  DO_NOT_MESSAGE: "bg-yellow-100 text-yellow-800",
};

// Client Type Colors
export const CLIENT_TYPE_COLORS = {
  COMMERCIAL: "bg-blue-100 text-blue-800",
  RESIDENTIAL: "bg-purple-100 text-purple-800",
};

// US States as objects with label (full name) and value (abbreviation)
export const US_STATES_LIST = [
  { value: "AL", label: "Alabama" },
  { value: "AK", label: "Alaska" },
  { value: "AZ", label: "Arizona" },
  { value: "AR", label: "Arkansas" },
  { value: "CA", label: "California" },
  { value: "CO", label: "Colorado" },
  { value: "CT", label: "Connecticut" },
  { value: "DE", label: "Delaware" },
  { value: "FL", label: "Florida" },
  { value: "GA", label: "Georgia" },
  { value: "HI", label: "Hawaii" },
  { value: "ID", label: "Idaho" },
  { value: "IL", label: "Illinois" },
  { value: "IN", label: "Indiana" },
  { value: "IA", label: "Iowa" },
  { value: "KS", label: "Kansas" },
  { value: "KY", label: "Kentucky" },
  { value: "LA", label: "Louisiana" },
  { value: "ME", label: "Maine" },
  { value: "MD", label: "Maryland" },
  { value: "MA", label: "Massachusetts" },
  { value: "MI", label: "Michigan" },
  { value: "MN", label: "Minnesota" },
  { value: "MS", label: "Mississippi" },
  { value: "MO", label: "Missouri" },
  { value: "MT", label: "Montana" },
  { value: "NE", label: "Nebraska" },
  { value: "NV", label: "Nevada" },
  { value: "NH", label: "New Hampshire" },
  { value: "NJ", label: "New Jersey" },
  { value: "NM", label: "New Mexico" },
  { value: "NY", label: "New York" },
  { value: "NC", label: "North Carolina" },
  { value: "ND", label: "North Dakota" },
  { value: "OH", label: "Ohio" },
  { value: "OK", label: "Oklahoma" },
  { value: "OR", label: "Oregon" },
  { value: "PA", label: "Pennsylvania" },
  { value: "RI", label: "Rhode Island" },
  { value: "SC", label: "South Carolina" },
  { value: "SD", label: "South Dakota" },
  { value: "TN", label: "Tennessee" },
  { value: "TX", label: "Texas" },
  { value: "UT", label: "Utah" },
  { value: "VT", label: "Vermont" },
  { value: "VA", label: "Virginia" },
  { value: "WA", label: "Washington" },
  { value: "WV", label: "West Virginia" },
  { value: "WI", label: "Wisconsin" },
  { value: "WY", label: "Wyoming" },
];

// Keep the abbreviated version for backward compatibility
export const US_STATES = US_STATES_LIST.map((state) => state.value);

// Mock Sales Executives
export const SALES_EXECUTIVES = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Mike Johnson" },
];

// Date Filter Presets
export const DATE_PRESETS = {
  LAST_7_DAYS: "Last 7 Days",
  LAST_MONTH: "Last Month",
  LAST_3_MONTHS: "Last 3 Months",
  LAST_YEAR: "Last Year",
  CUSTOM: "Custom",
};

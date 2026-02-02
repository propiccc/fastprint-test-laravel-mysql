import { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';

export default function Calender({ id, value, onChange, className = "" }) {
  const [selectedDate, setSelectedDate] = useState(value ? new Date(value + '-01') : new Date());
  const [isOpen, setIsOpen] = useState(false);

  const monthShortNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const handleChange = (date) => {
    setSelectedDate(date);

    if (date) {
      const monthShort = monthShortNames[date.getMonth()];
      const year = date.getFullYear();
      const formattedDate = `${monthShort} ${year}`;

      onChange({ target: { value: formattedDate } });
      setIsOpen(false);
    }
  };

  return (
    <div className="w-full relative">
      <input
        id={id}
        type="text"
        value={value || 'MM/YYYY'}
        readOnly
        onClick={() => setIsOpen(!isOpen)}
        className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-1 ${className}`}
        placeholder="Pilih Tanggal"
      />

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 z-50 calendar-wrapper rounded-lg shadow-lg p-3 w-full sm:w-auto">
          <Calendar
            onChange={handleChange}
            value={selectedDate}
            view="year"
            maxDetail="year"
            minDetail="year"
            showNavigation={true}
            // navigationLabel={({ date }) => `${date.getFullYear()}s`}
            // next2Label={null}
            // prev2Label={null}
          />
        </div>
      )}
    </div>
  );
}

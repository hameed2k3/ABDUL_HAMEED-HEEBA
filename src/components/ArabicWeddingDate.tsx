import { invitation } from "@/config/invitation";

/** Live Arabic text, shared by the date reveal and celebration programme. */
export function ArabicWeddingDate({
  includeWeekday = true,
}: {
  includeWeekday?: boolean;
}) {
  return (
    <span className="arabic-wedding-date" lang="ar" dir="rtl">
      <span className="arabic-wedding-date-text">
        {includeWeekday && `${invitation.hijriDate.weekdayArabic}، `}
        {invitation.hijriDate.arabic}
      </span>
      <small>{invitation.hijriDate.calendarLabelArabic}</small>
    </span>
  );
}

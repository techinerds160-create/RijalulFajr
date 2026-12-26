export interface PrayerZone { id: number; name: string; areas: string; }
export const zones: PrayerZone[] = [
  { id: 1, name: 'Colombo', areas: 'Colombo / Gampaha / Kalutara' },
  { id: 2, name: 'Jaffna', areas: 'Jaffna / Nallur' },
  { id: 3, name: 'Northern inland', areas: 'Mullaitivu (excl. Nallur) / Kilinochchi / Vavuniya' },
  { id: 4, name: 'Mannar & Puttalam', areas: 'Mannar / Puttalam' },
  { id: 5, name: 'North Central', areas: 'Anuradhapura / Polonnaruwa' },
  { id: 6, name: 'Kurunegala', areas: 'Kurunegala' },
  { id: 7, name: 'Central highlands', areas: 'Kandy / Matale / Nuwara Eliya' },
  { id: 8, name: 'Eastern coast', areas: 'Batticaloa / Ampara' },
  { id: 9, name: 'Trincomalee', areas: 'Trincomalee' },
  { id: 10, name: 'Uva & eastern inland', areas: 'Badulla / Monaragala / Padiyatalawa / Dehiattakandiya' },
  { id: 11, name: 'Sabaragamuwa', areas: 'Ratnapura / Kegalle' },
  { id: 12, name: 'Galle & Matara', areas: 'Galle / Matara' },
  { id: 13, name: 'Hambantota', areas: 'Hambantota' },
];

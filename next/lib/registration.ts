export const requiredFields = ['firstName','lastName','gender','email','jobPosition','institution','country','address','countryCode','phoneNumber','typeOfAttendance','presentationType','section','attendant','excursion'] as const;
export type RegistrationField = typeof requiredFields[number];
export type RegistrationValues = Record<RegistrationField,string>;
export type RegistrationErrors = Partial<Record<RegistrationField|'files','required'|'invalidEmail'|'invalidPhone'|'invalidFiles'>>;
export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export function validateRegistration(values: RegistrationValues, files: {name:string;size:number}[]): RegistrationErrors {
  const errors: RegistrationErrors = {};
  for (const field of requiredFields) if (!values[field]?.trim()) errors[field] = 'required';
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'invalidEmail';
  if (values.countryCode && !/^\+\d{1,4}$/.test(values.countryCode)) errors.countryCode = 'invalidPhone';
  if (values.phoneNumber && !/^[\d\s().-]{4,24}$/.test(values.phoneNumber)) errors.phoneNumber = 'invalidPhone';
  const digits = `${values.countryCode}${values.phoneNumber}`.replace(/\D/g,'');
  if (values.countryCode && values.phoneNumber && (digits.length < 7 || digits.length > 15)) errors.phoneNumber = 'invalidPhone';
  if (files.length > 10 || files.some(file => !/\.docx?$/i.test(file.name) || file.size <= 0 || file.size > MAX_FILE_BYTES)) errors.files = 'invalidFiles';
  return errors;
}

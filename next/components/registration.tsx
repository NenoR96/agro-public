'use client';
import { useRef, useState, type FormEvent } from 'react';
import type { Locale } from '@/lib/routes';
import type { Content } from '@/lib/content';
import { ui } from '@/lib/ui';
import { plainText } from '@/lib/html';
import { FileText } from './icons';
import { validateRegistration, type RegistrationValues, type RegistrationField, type RegistrationErrors, requiredFields } from '@/lib/registration';
import countryData from '../../src/assets/languages/countriesNumbers.json';
const countries = [...countryData].sort((a,b)=>a.name.localeCompare(b.name));
export function Registration({locale, labels:l}: {locale:Locale;labels:Content['importantInfo']['registration']}) {
  const t = ui(locale), [files,setFiles] = useState<File[]>([]), [errors,setErrors] = useState<RegistrationErrors>({});
  const summary = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const names: Record<RegistrationField,string> = {firstName:l.name,lastName:l.lastname,gender:l.gender,email:l.email,jobPosition:l.jobPosition,institution:l.institution,country:l.country,address:l.address,countryCode:l.countryCode,phoneNumber:l.phoneNumber,typeOfAttendance:l.typeOfAttendance,presentationType:l.presentationType,section:l.section,attendant:l.questionTwo,excursion:l.questionOne};
  const label = (field:RegistrationField) => <label htmlFor={field}>{names[field]} <span aria-hidden="true">*</span></label>;
  const error = (field:RegistrationField) => errors[field] && <p className="field-error" id={`${field}-error`}>{t[errors[field]!]}</p>;
  const field = (name:RegistrationField,type='text',autoComplete?:string) => <div className="form-field" key={name}>{label(name)}<input id={name} name={name} type={type} required autoComplete={autoComplete} aria-invalid={!!errors[name]} aria-describedby={errors[name]?`${name}-error`:undefined}/>{error(name)}</div>;
  const select = (name:RegistrationField,options:{label:string;value:string}[]) => <div className="form-field" key={name}>{label(name)}<select id={name} name={name} required defaultValue="" aria-invalid={!!errors[name]} aria-describedby={errors[name]?`${name}-error`:undefined}><option value="" disabled>{t.choose}</option>{options.map((option,i)=><option value={option.value} key={`${option.value}-${i}`}>{option.label}</option>)}</select>{error(name)}</div>;
  const options = (values:string[])=>values.map(value=>({label:value,value}));
  function onSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(requiredFields.map(key=>[key,String(data.get(key)||'')])) as RegistrationValues;
    setErrors(validateRegistration(values,files));
    requestAnimationFrame(()=>summary.current?.focus());
    // Intentionally no network mutation until the hardened API contract is implemented.
  }
  return <><div className="notice-box" role="status"><strong>{t.closed}</strong><p>{t.closedHelp} <a href="mailto:agrosym2026@gmail.com" className="text-link">agrosym2026@gmail.com</a></p></div>
    <form onSubmit={onSubmit} noValidate>
      {Object.keys(errors).length>0 && <div className="error-summary" ref={summary} tabIndex={-1} role="alert"><strong>{t.reviewErrors}</strong><ul>{Object.entries(errors).map(([name,code])=><li key={name}><a href={`#${name}`}>{name==='files'?t.abstracts:names[name as RegistrationField]}: {t[code]}</a></li>)}</ul></div>}
      <fieldset className="form-section"><legend>01 · {t.personal}</legend><div className="form-grid">{field('firstName','text','given-name')}{field('lastName','text','family-name')}{field('email','email','email')}{select('gender',options(l.genderAnswers))}</div></fieldset>
      <fieldset className="form-section"><legend>02 · {t.affiliation}</legend><div className="form-grid">{field('institution','text','organization')}{field('jobPosition','text','organization-title')}{select('country',countries.map(c=>({label:c.name,value:c.name})))}{field('address','text','street-address')}{select('countryCode',countries.filter(c=>c.phone).map(c=>({label:`${c.name} (${c.phone})`,value:c.phone!})))}{field('phoneNumber','tel','tel-national')}</div></fieldset>
      <fieldset className="form-section"><legend>03 · {t.participation}</legend><div className="form-grid">{select('typeOfAttendance',options(l.typeOfAttendanceAnswers))}{select('presentationType',options(l.presentationTypeAnswers))}{select('section',options(l.sectionAnswers))}{select('excursion',options(l.questionOneAnswers))}{select('attendant',options(l.questionTwoAnswers))}</div></fieldset>
      <fieldset className="form-section"><legend>04 · {t.abstracts}</legend><aside className="notice-box fee-payment-notice"><p>{plainText(l.reminder)}</p></aside><div className="upload-field abstract-upload">
        <div className="upload-heading"><span className="upload-icon"><FileText size={26}/></span><div><strong>{t.abstracts}</strong><p id="file-policy" className="form-help">{t.filesHint}</p></div></div>
        <label className="button upload-picker">
          <span>{t.chooseFiles}</span>
          <input ref={fileInput} id="files" name="files" type="file" accept=".doc,.docx" multiple aria-label={t.chooseFiles} aria-describedby={errors.files?'file-policy files-error':'file-policy'} onChange={event=>{setFiles(previous=>[...previous,...Array.from(event.target.files||[])]);event.target.value='';}}/>
        </label>
        <p className="upload-status" role="status">{files.length ? t.selectedFiles + ': ' + files.length : t.noFiles}</p>
      </div>
      {errors.files && <p className="field-error" id="files-error" role="alert">{t.invalidFiles}</p>}
      {files.length>0 && <ul className="file-list abstract-files" aria-label={t.selectedFiles}>{files.map((file,index)=><li key={file.name+'-'+index}><FileText size={20}/><span className="selected-file"><strong>{file.name}</strong><small>{Math.max(1,Math.ceil(file.size/1024))} KB</small></span><button type="button" onClick={()=>{setFiles(previous=>previous.filter((_,i)=>i!==index));fileInput.current?.focus();}} aria-label={t.remove+' '+file.name}>{t.remove}</button></li>)}</ul>}</fieldset>
      <div className="form-actions"><button type="submit" className="button" disabled title={t.closed}>{t.submit}</button></div>
    </form></>;
}

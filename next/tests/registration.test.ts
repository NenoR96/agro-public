import { test } from 'node:test';
import assert from 'node:assert/strict';
import { requiredFields, validateRegistration, MAX_FILE_BYTES, type RegistrationValues } from '../lib/registration.ts';
const values = { ...Object.fromEntries(requiredFields.map(key=>[key,'Example'])),email:'researcher@example.technology',countryCode:'+387',phoneNumber:'65 123 456' } as RegistrationValues;
test('accepts modern email suffixes and international phone formatting',()=>{
  assert.deepEqual(validateRegistration(values,[{name:'ABSTRACT.DOCX',size:1024}]),{});
});
test('country prefix is part of required validation',()=>{
  assert.equal(validateRegistration({...values,countryCode:''},[]).countryCode,'required');
  assert.equal(validateRegistration({...values,countryCode:'null'},[]).countryCode,'invalidPhone');
});
test('rejects invalid upload extensions, empty files, oversized files and excess count',()=>{
  for (const files of [[{name:'paper.exe',size:100}],[{name:'paper.docx',size:0}],[{name:'paper.doc',size:MAX_FILE_BYTES+1}],Array.from({length:11},()=>({name:'paper.docx',size:100}))]) assert.equal(validateRegistration(values,files).files,'invalidFiles');
});
test('rejects whitespace fields and invalid email/phone values',()=>{
  const errors=validateRegistration({...values,firstName:'  ',email:'not-an-email',phoneNumber:'letters'},[]);
  assert.equal(errors.firstName,'required'); assert.equal(errors.email,'invalidEmail'); assert.equal(errors.phoneNumber,'invalidPhone');
});

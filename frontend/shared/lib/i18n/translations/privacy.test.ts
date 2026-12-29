import { test } from 'node:test';
import assert from 'node:assert/strict';
import { es } from './es.ts';
import { en } from './en.ts';

function appointmentSection(sections: readonly { title: string; paragraphs: readonly string[] }[]) {
  return sections.find((s) => s.paragraphs.join(' ').includes('Google'));
}

test('the Spanish policy describes the appointment data of the demos', () => {
  const section = appointmentSection(es.legal.privacy.sections);
  assert.ok(section);
  const text = section.paragraphs.join(' ');
  for (const word of ['nombre', 'teléfono', 'calendario', 'todas las noches', 'datos inventados']) {
    assert.match(text, new RegExp(word));
  }
});

test('the English policy describes the appointment data of the demos', () => {
  const section = appointmentSection(en.legal.privacy.sections);
  assert.ok(section);
  const text = section.paragraphs.join(' ');
  for (const word of ['name', 'phone', 'calendar', 'every night', 'made-up']) {
    assert.match(text, new RegExp(word));
  }
});

test('both languages keep the same number of privacy sections', () => {
  assert.equal(es.legal.privacy.sections.length, en.legal.privacy.sections.length);
});

test('privacy no longer mentions a theme preference', () => {
  const esText = JSON.stringify(es.legal.privacy);
  const enText = JSON.stringify(en.legal.privacy);
  assert.doesNotMatch(esText, /modo claro u oscuro/);
  assert.doesNotMatch(enText, /light or dark/);
  assert.match(esText, /1727406223001/);
  assert.match(enText, /1727406223001/);
});

test('both languages say who reads the chat and how long the phone is kept', () => {
  const esText = JSON.stringify(es.legal.privacy);
  const enText = JSON.stringify(en.legal.privacy);
  for (const claim of [/pueden leerla/, /30 días después de su última actividad/, /a los 90 días de haberlo creado/, /conversaciones de WhatsApp con el asistente/, /La empresa y el cargo del registro comercial los conservamos/, /asistente de la demostración, donde usted escribió esos datos/]) {
    assert.match(esText, claim);
  }
  for (const claim of [/can read it/, /30 days after its last activity/, /90 days after the record was created/, /WhatsApp conversations with the assistant/, /We keep the company and job title in our sales records/, /demonstration's assistant, where you wrote that data/]) {
    assert.match(enText, claim);
  }
});

test('both languages say how Google handles voice notes', () => {
  const claims = [/Vertex AI/, /24 (horas|hours)/, /90 (días|days)/, /docs\/data-governance\)/, /abuse-monitoring\)/];
  for (const { legal } of [es, en]) {
    const paragraph = legal.privacy.sections
      .flatMap((s): readonly string[] => s.paragraphs)
      .find((p) => p.includes('Vertex AI'));
    assert.ok(paragraph);
    for (const claim of claims) assert.match(paragraph, claim);
  }
});

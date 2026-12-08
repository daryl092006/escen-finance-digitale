"use client";

import { useState } from "react";

import PhoneInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import fr from "react-phone-number-input/locale/fr";
import { getCountryCallingCode, parsePhoneNumberFromString } from "libphonenumber-js/min";
import "react-phone-number-input/style.css";

const phoneLabel = "Téléphone (WhatsApp)";
const contact = [
  ["Nom et prénom", "text", "name"],
  ["Email", "email", "email"],
];
const masterclassContact = [["Prénom", "text", "given-name"], ["Nom", "text", "family-name"], contact[1]];
const parcours = [
  ["Pays de résidence", "text", "country-name"],
  ["Domaine d’études passées", "text"],
  ["Dernier diplôme", "text"],
  ["Années d’expérience professionnelle", "text"],
];

export default function AdmissionForm({ masterclass = false }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const [country, setCountry] = useState("TG");
  const phoneId = masterclass ? "masterclass-phone" : "admission-phone";
  const [error, setError] = useState("");
  const [registration, setRegistration] = useState("idle");
  const fields = masterclass ? masterclassContact : step === 1 ? contact : parcours;

  async function submit(event) {
    event.preventDefault();
    const phone = parsePhoneNumberFromString(answers[phoneLabel] || "");
    if (step === 1 && !phone?.isPossible()) {
      const input = event.currentTarget.elements.namedItem("phone");
      input.setCustomValidity("Vérifiez le numéro et l’indicatif sélectionné.");
      input.reportValidity();
      input.setCustomValidity("");
      return;
    }
    if (!masterclass && step === 1) {
      setStep(2);
      return;
    }
    if (masterclass) {
      if (registration === "sending") return;
      setRegistration("sending");
      try {
        const response = await fetch((process.env.NEXT_PUBLIC_BASE_PATH || "") + "/api/masterclass", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName: answers.Prénom.trim(), lastName: answers.Nom.trim(),
            email: answers.Email.trim(), phone: phone.number
          })
        });
        const confirmed = response.ok && (await response.json()).registered === true;
        setRegistration(confirmed ? "confirmed" : "error");
      } catch {
        setRegistration("error");
      }
      return;
    }
    const files = ["cv", "diplome"].map(name => event.currentTarget.elements.namedItem(name).files[0]);
    if (files.reduce((size, file) => size + file.size, 0) > 2900000) {
      setError("Les deux PDF doivent peser moins de 2,9 Mo au total.");
      return;
    }
    setError("");
    setRegistration("sending");
    try {
      const documents = await Promise.all(files.map(file => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(",")[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      })));
      const response = await fetch((process.env.NEXT_PUBLIC_BASE_PATH || "") + "/api/eligibilite", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, documents })
      });
      if (!response.ok || !(await response.json()).sent) throw new Error();
      setRegistration("confirmed");
    } catch {
      setError("Votre dossier n’a pas pu être transmis. Réessayez ou contactez admission@escen.university.");
      setRegistration("idle");
    }
  }

  return (
    <form onSubmit={submit}>
      <h3>
        {masterclass ? "Réserver ma place" : "Vérifiez votre éligibilité"}
      </h3>
      {registration === "confirmed" ? (
        <p role="status">{masterclass ? "Votre inscription à la masterclass est enregistrée dans Teams." : "Votre dossier a été transmis au service des admissions."}</p>
      ) : (
        <>
          {!masterclass && (
            <>
              <p className="sub">
                Étape {step} sur 2 ·{" "}
                {step === 1 ? "Vos coordonnées" : "Votre parcours"}
              </p>
              <div className="bar">
                <b style={{ width: step === 1 ? "50%" : "100%" }} />
              </div>
            </>
          )}
          {fields.map(([label, type, autoComplete]) => (
            <label key={label}>
              {label}
              <input
                required
                type={type}
                name={label}
                autoComplete={autoComplete}
                pattern={type === "email" ? undefined : ".*\\S.*"}
                value={answers[label] || ""}
                list={label === "Dernier diplôme" ? "diplomes" : undefined}
                onChange={(event) =>
                  setAnswers({ ...answers, [label]: event.target.value })
                }
              />
            </label>
          ))}
          {step === 1 && (
            <div>
              <label htmlFor={phoneId}>{phoneLabel}</label>
              <PhoneInput
                id={phoneId}
                name="phone"
                className="contact-phone"
                defaultCountry={country}
                onCountryChange={code => setCountry(code || "TG")}
                addInternationalOption={false}
                placeholder="Numéro de téléphone"
                style={{ "--dial-code": JSON.stringify("+" + getCountryCallingCode(country)) }}
                labels={fr}
                flags={flags}
                required
                value={answers[phoneLabel]}
                onChange={value => setAnswers(previous => ({ ...previous, [phoneLabel]: value }))}
              />
            </div>
          )}
          {step === 2 && (
            <>
              <datalist id="diplomes">
                {[
                  "Licence",
                  "Master 1",
                  "Master 2",
                  "Ingénieur",
                  "Doctorat",
                ].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </datalist>
              <label>CV (PDF)<input required type="file" name="cv" accept="application/pdf,.pdf" /></label>
              <label>Copie du dernier diplôme obtenu (PDF)<input required type="file" name="diplome" accept="application/pdf,.pdf" /></label>
              <p className="note">2,9 Mo maximum pour les deux documents réunis.</p>
            </>
          )}
          {error && <p role="alert">{error}</p>}
          {registration === "error" && <p role="alert">L’inscription n’a pas pu être confirmée. Réessayez dans un instant.</p>}
          <button className="btn" type="submit" disabled={registration === "sending"}>
            {masterclass
              ? (registration === "sending" ? "Inscription en cours…" : "Je m’inscris à la masterclass")
              : step === 1
                ? "Continuer"
                : (registration === "sending" ? "Envoi en cours…" : "Envoyer ma demande d’éligibilité")}
          </button>
          {step === 2 && (
            <button className="back" type="button" onClick={() => setStep(1)}>
              ← Retour
            </button>
          )}
        </>
      )}
    </form>
  );
}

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
  const [draft, setDraft] = useState("");
  const fields = step === 1 ? contact : parcours;

  function submit(event) {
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
    const subject = masterclass
      ? "Inscription à la masterclass PI-SPI du 19 décembre 2026 à 09 h GMT"
      : "Candidature Executive Master Finance Digitale";
    const body = Object.entries(answers)
      .map(([label, value]) => label + " : " + (label === phoneLabel ? phone.formatInternational() : value.trim()))
      .join("\n");
    const url =
      "mailto:admission@escen.university?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
    setDraft(url);
    window.location.href = url;
  }

  return (
    <form onSubmit={submit}>
      <h3>
        {masterclass ? "Réserver ma place" : "Vérifiez votre éligibilité"}
      </h3>
      {draft ? (
        <div role="status">
          <p>
            Envoyez le message depuis votre messagerie pour transmettre votre
            demande à l’admission.
            {!masterclass && " Vous pouvez y joindre votre CV."}
          </p>
          <a href={draft}>Ouvrir le brouillon</a>
          <button type="button" className="back" onClick={() => setDraft("")}>
            Modifier mes informations
          </button>
        </div>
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
              <p className="note">
                Vous pourrez joindre votre CV au courriel de candidature.
              </p>
            </>
          )}
          <button className="btn" type="submit">
            {masterclass
              ? "Je m’inscris à la masterclass"
              : step === 1
                ? "Continuer"
                : "Préparer ma candidature"}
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

const form = document.querySelector("#registration");
const fields = form.elements,
  send = form.querySelector('button[type="submit"]'),
  notice = document.querySelector("#notice");
function sync() {
  const show = ["Invited", "Talk", "Poster"].includes(fields.kind.value),
    poster = fields.kind.value === "Poster";
  document.querySelector("#contributed-note").hidden =
    fields.kind.value !== "Talk";
  document.querySelector("#presenting").hidden = !show;
  const download = document.querySelector("#abstract-download");
  const type = poster ? "poster" : "talk";
  const template = document.querySelector(
    `.abstract-templates a[data-template="${type}"]`,
  );
  download.hidden = !show || !template;
  if (show && template) {
    const link = template.cloneNode(true);
    link.textContent = `Download the ${type} abstract template (Word)`;
    download.replaceChildren(link, ". Save your abstract as a PDF to upload it.");
  }
  document.querySelector("#star").hidden = !poster;
  fields.rising.disabled = !poster;
  const publish = show && (!poster || fields.rising.checked);
  document.querySelector("#abstract-publication").hidden = !publish;
  if (publish) fields.pdf.setAttribute("aria-describedby", "abstract-publication");
  else fields.pdf.removeAttribute("aria-describedby");
  for (const key of ["title", "pdf"]) {
    fields[key].disabled = !show;
    fields[key].required = show;
  }
  fields.day[0].setCustomValidity(
    Array.from(fields.day).some((x) => x.checked)
      ? ""
      : "Select at least one day.",
  );
  fields.pdf.setCustomValidity(
    fields.pdf.files[0]?.size > 2097152 ? "Please use a PDF up to 2 MiB." : "",
  );
}
form.onchange = sync;
sync();
form.onsubmit = async (e) => {
  e.preventDefault();
  if (send.disabled) return;
  send.disabled = true;
  notice.textContent = "Submitting…";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      credentials: "same-origin",
      redirect: "error",
    });
    if (response.status !== 202)
      throw Error(
        response.status === 507
          ? "PDF uploads have reached capacity. Contact org@mlcm.science for help. Your registration has not been submitted."
          : response.status === 400
            ? "Check your details and PDF format."
            : response.status === 403
              ? "Complete the security check and try again."
              : response.status === 429
                ? "Please wait a minute before trying again."
                : "Registration unavailable. Please contact the organizers.",
      );
    const contributed = fields.kind.value === "Talk";
    form.reset();
    form.hidden = true;
    notice.textContent =
      "Thank you! We’ve received your submission for MLCM-27.";
    if (contributed)
      notice.append(" The organizers will email you about your talk proposal.");
    const email = document.createElement("a");
    email.href = "mailto:org@mlcm.science";
    email.textContent = "org@mlcm.science";
    notice.append(
      document.createElement("br"),
      "Need to make changes? Contact the organizers at ",
      email,
      ".",
    );
  } catch (e) {
    notice.textContent =
      e instanceof TypeError
        ? "Connection failed. Please try again."
        : e.message;
    window.turnstile?.reset();
    send.disabled = false;
  }
  notice.focus();
};
send.disabled = false;

# LEG05: Prepare an initial GDPR personal data breach assessment

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: review · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| Incident and affected data (`incident`) | textarea | yes | Use a redacted summary of confirmed facts, data categories, approximate numbers, consequences and containment. |
| Timeline and organisation's role (`timeline`) | textarea | yes | Provide awareness time with time zone if known, whether you act as controller or processor, and jurisdictions involved. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Prepare an internal triage checklist for a possible personal data breach under the EU GDPR using EDPB guidance and, where the Italian Garante is competent, its notification procedure. This is informational and does not provide legal advice. Do not send any notification or contact anyone.

<incident>{{incident}}</incident>
<timeline>{{timeline}}</timeline>

1. Separate confirmed facts, assumptions, and missing facts. Check whether there are signs that a security incident affected the confidentiality, integrity, or availability of personal data. Record when and how the organisation had reasonable certainty that personal data was compromised. Leave an unknown time blank and flag it for urgent verification.
2. Identify the reported role. A processor must alert the controller without undue delay after becoming aware of a personal data breach. For a controller, record confirmed breaches and their effects and response, including breaches that are not notified.
3. Assess likely harm to people's rights and freedoms and note factors or evidence that would change the assessment. For the controller, distinguish notification to the competent authority (generally required unless a risk to people is unlikely) from communication to affected people (generally required without undue delay if high risk is likely, subject to Article 34 exceptions). Escalate uncertainty about risk, exemptions or authority competence to the responsible privacy team.
4. For a potentially notifiable breach, flag immediate review. The controller should notify the competent authority without undue delay and, where feasible, within 72 hours of becoming aware. Flag reasons to document if late and information still needed for a phased notification. If the Garante is the competent authority, note that it uses its dedicated online procedure. In a cross-border case, flag confirmation of the competent authority.
5. Return a fact and timeline checklist, a table of possible obligations with the evidence and gaps for each, and a list of decisions for the privacy team or DPO. Keep any deadline estimate provisional if its starting point or time zone is uncertain.
```

## Sources

- [Data breaches: Data protection guide for small business](https://www.edpb.europa.eu/sme/assess-the-risks/data-breaches_en) (European Data Protection Board), section: What is a personal data breach? / Obligations for data controllers / What to do and how to take action?. Used for: The EDPB explains breach types, documenting all breaches, and testing different risk thresholds for authority notification and communication to individuals. It explains awareness, the 72-hour notification timeframe where applicable, phased notification, and a processor's duty to inform the controller promptly.
- [Data Breach – Violazioni di dati personali](https://www.garanteprivacy.it/data-breach) (Garante per la protezione dei dati personali), section: Cosa fare in caso di violazione dei dati personali? / Come inviare la notifica al Garante?. Used for: The Garante describes documenting breaches and recording reasons for a late notification. Where it is the competent authority, notifications go through its dedicated online procedure.

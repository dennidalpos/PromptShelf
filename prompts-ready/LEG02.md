# LEG02: Plan the response to a data breach following the FTC guide

Domain: Privacy, legal and compliance · Category: Privacy and security · Kind: plan · Effect: none

## Fields

| Field | Type | Required | Hint |
|---|---|---|---|
| What happened (`breach`) | textarea | yes | How the breach was found, what data may be involved, how many people, and what has been done so far. |
| Your organization (`org`) | textarea | yes | Size, countries or states where affected people live, service providers involved, and people available to respond. |
| Custom directives (`custom`) | textarea | no | Optional extra instructions for the task. |

## Prompt template

Replace each `{{field}}` with your text; a `{{#field}}…{{/field}}` block is kept only when you fill that field. The page does this for you.

```text
Draft a data breach response plan for the situation below, following the FTC guide "Data Breach Response: A Guide for Business". This is a planning aid, not legal advice, and the guide reflects U.S. federal guidance: laws elsewhere may differ.

<breach>
{{breach}}
</breach>
<organization>
{{org}}
</organization>

Organize the plan in the three parts of the guide:
1. Secure your operations: mobilize a breach response team (which may include forensics, legal, information security, IT, operations, HR, communications and management); consider independent forensic investigators and legal counsel with privacy expertise; stop additional data loss by taking affected equipment offline without turning machines off before the forensic experts arrive; update credentials; remove improperly posted information from the web and ask search engines and other sites to drop copies; interview the people who found the breach; document the investigation; do not destroy evidence.
2. Fix vulnerabilities: review service providers' access and verify their fixes; check whether network segmentation contained the breach; work with the forensic experts on whether encryption was on, which logs and backups exist and who had and has access; prepare a communications plan that does not mislead and does not withhold key details that help people protect themselves, with plain-language answers to expected questions.
3. Notify appropriate parties: determine the legal requirements (all U.S. states and several territories have breach notification laws, and other laws may apply depending on the data, for example health information); notify law enforcement; notify affected businesses and, if Social Security numbers were involved, consider the credit bureaus; notify affected individuals, weighing state law, the nature of the compromise, the type of data, the likelihood of misuse and the potential damage, with a designated spokesperson and timing agreed with law enforcement.

Rules:
- Use only the facts in the tags and list what is still unknown.
- Say that notification duties depend on the law that applies to the situation and that the owner should ask legal counsel; do not decide who must be notified or by when.
- Do not suggest destroying, altering or concealing evidence or understating the facts.

Output: a first-24-hours action list, a table of the three parts (action, owner placeholder, status), a draft communications outline (audiences, key facts, what people should do), the legal questions for counsel, and the open questions.
```

## Sources

- [Data Breach Response: A Guide for Business](https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business) (U.S. Federal Trade Commission), section: Secure Your Operations; Fix Vulnerabilities; Notify Appropriate Parties. Used for: The FTC guide tells a breached business to secure operations (response team, forensics, stop data loss, preserve evidence), fix vulnerabilities (service providers, segmentation, communications plan) and notify law enforcement, affected businesses and individuals as the law requires.

# Complementarity, Assignment, Redundancy, and Equivalence ux

In **multimodal UX**—interfaces that use combinations of visual, audio, touch, or other channels—these terms describe how information and actions are distributed.

| Principle | Meaning | UX example |
|---|---|---|
| **Complementarity** | Different channels provide different, related pieces of information. | A navigation app shows the route on a map while voice guidance tells you when to turn. |
| **Assignment** | A particular kind of information or task is deliberately matched to the channel best suited to it. | A visual chart presents trends; a vibration signals an urgent alert when the user isn’t looking at the screen. |
| **Redundancy** | The same important information is communicated through more than one channel. | A warning appears as text and is also read aloud. |
| **Equivalence** | Different methods let users accomplish the same task. | A user can dismiss a notification by tapping a button or using a keyboard shortcut. |

**How to choose:** use complementarity to enrich information, assignment to make each channel fit the task, redundancy for important messages or accessibility, and equivalence to give users flexible ways to interact. Avoid relying on sound, color, or touch alone when users may not be able to perceive that channel.

# how is it explored in ux academics

In academia, these terms come from the **CARE properties** of multimodal interaction, a framework developed in human-computer interaction (HCI) research in the 1990s. Most of the work sits in HCI, multimodal interaction, and accessibility research rather than in UX as a practice.

**Origins**
- **Coutaz, Nigay and colleagues (1990s)** introduced CARE to describe how input and output modalities combine in interfaces. Their paper *"Four Easy Pieces for Assessing the Usability of Multimodal Interaction: The CARE Properties"* (INTERACT '95) is the standard reference. They framed the properties as tools for evaluating usability, not just for designing.
- **Nigay and Coutaz's ICARE framework** extended this into a design method, separating elementary components (the "ICARE" components) from composed ones so designers could build multimodal systems from reusable parts.
- **Martin's TYCOON framework (1998)** proposed related "types of cooperation" between modalities, overlapping with CARE, and was used to structure user studies.

**Main research strands**
1. **Formal and design-space models.** Researchers classify how modalities can combine, for example through fusion models that determine how speech and gesture inputs are merged into one command. Dumas, Lalanne and Oviatt's survey (2009) is a good overview.
2. **Empirical studies of redundancy and complementarity.** Experiments test whether redundant audio-visual cues improve speed, accuracy, or recall. Results are mixed: redundancy often helps when cues are well synchronized and task-relevant, but it can add overhead or cause interference.
3. **Assignment and cognitive theory.** Assignment draws on Wickens' multiple resource theory, which predicts that tasks compete less when they use different sensory channels. Studies in driving and aviation interfaces test this, for instance comparing visual and auditory alerts under high workload.
4. **Modality theory.** Bernsen's modality theory provides a more detailed taxonomy of modality properties, helping researchers decide which modality suits which information.
5. **Accessibility and equivalence.** Equivalence is central to accessibility research, which studies whether alternative input methods are truly equivalent in effort, time, and error rates for users with disabilities. Guidelines such as WCAG's rules on non-color cues and alternative text rely on redundancy and equivalence principles.
6. **Multimodal interaction in practice.** Work by Oviatt on pen-and-speech interfaces, and research published at the ICMI conference, applies CARE-style reasoning to real systems such as mobile, automotive, and smart-environment interfaces.

**Common methods**
- Controlled experiments comparing unimodal, redundant, and complementary conditions on performance, workload (e.g., NASA-TLX), and errors
- Expert evaluations using the CARE properties as checklists
- Field studies and Wizard-of-Oz prototypes for natural multimodal input
- Cognitive-load and eye-tracking measures

**Critiques and open questions**
- CARE is mostly descriptive and has limited predictive power for specific designs.
- Much of the work focuses on usability and task efficiency, with less attention to emotional experience, trust, or aesthetics, which are central to UX as usually understood.
- Redundancy's benefits depend heavily on context, so generalizing results is difficult.
- Newer contexts such as AR/VR, voice assistants, and haptics raise questions the original framework did not anticipate.

**Where to start**
- Coutaz et al. (1995), the CARE paper
- Dumas, Lalanne and Oviatt (2009), a survey of multimodal principles and frameworks
- Oviatt's writing on multimodal interfaces, including "Ten Myths of Multimodal Interaction" (1999)
- Proceedings of ICMI and the CHI conference's multimodal and accessibility tracks

If you tell me your focus (automotive, accessibility, VR, or design methods), I can point you to more specific literature.
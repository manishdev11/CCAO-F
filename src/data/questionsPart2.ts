import { ExamQuestion } from '../types/exam';

export const QUESTIONS_PART_2: ExamQuestion[] = [
  {
    id: 41,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a knowledge worker summarizing common prompt failure patterns for the team. Which pattern most often produces vague or off-target output?',
    options: [
      { key: 'A', text: 'A prompt that names a topic but does not state the task, audience, or required output structure.' },
      { key: 'B', text: 'A prompt that explicitly names the role, task, audience, and required output format.' },
      { key: 'C', text: 'A prompt that includes a representative example of the desired output.' },
      { key: 'D', text: 'A prompt that adds clear constraints on length and tone.' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 42,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A project lead is evaluating a Claude-generated status report against the project charter. The report will be delivered to a steering committee, which expects accurate status against committed milestones. Which set of criteria provides the strongest evaluation frame?',
    options: [
      { key: 'A', text: "Readability, narrative flow, and whether the report tells a coherent story about the project's progress." },
      {
        key: 'B',
        text: 'Speed of generation, visual presentation quality, and consistency with the formatting used in previous status reports.',
      },
      { key: 'C', text: 'Length, formatting consistency, and tone appropriateness for a steering committee audience.' },
      {
        key: 'D',
        text: 'Accuracy of facts against the charter, completeness against required reporting fields, and relevance to the audience receiving the report.',
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 43,
    domain: 'Workflow Integration & Optimization',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a project manager weighing workflow steps by how much leverage Claude integration provides. Which workflow step typically offers the greatest Claude leverage in a knowledge-work team?',
    options: [
      { key: 'A', text: 'Approving final deliverables for external publication without further review' },
      { key: 'B', text: 'Negotiating contractual terms with external parties on behalf of the company' },
      { key: 'C', text: 'Drafting and synthesizing across many sources for a downstream reviewer' },
      { key: 'D', text: 'Making final personnel decisions about hiring, promotion, or termination' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 44,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      "You are an operations lead and notice that a Project's outputs have been drifting from the team's current expectations. Which maintenance action should be tried first?",
    options: [
      { key: 'A', text: 'Retire the Project and rebuild a new one from scratch with fresh content.' },
      { key: 'B', text: 'Switch the Project to a different Claude model in the hope it behaves better.' },
      { key: 'C', text: "Review the Project's instructions and reference materials against current standards." },
      { key: 'D', text: 'Continue using the Project and accept the drift as the new baseline of behavior.' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 45,
    domain: 'Model Selection & Capabilities',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a customer-success lead running an interactive workflow where each turn must respond quickly and the per-turn reasoning is light. Which selection best aligns with the requirements?',
    options: [
      { key: 'A', text: 'Choose Haiku to keep latency low and to handle a light reasoning load efficiently at scale.' },
      { key: 'B', text: 'Choose a model based on the alphabetical order of its name.' },
      { key: 'C', text: 'Choose any model because latency does not vary by model.' },
      { key: 'D', text: 'Choose Opus to maximize reasoning depth despite higher latency.' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 46,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are sorting Claude output structural defects by which most undermines clarity. Which structural defect most severely undermines the clarity of the output?',
    options: [
      { key: 'A', text: 'A single subheading is shorter than the other subheadings in the document.' },
      { key: 'B', text: 'Two adjacent paragraphs present the same information using inconsistent terminology.' },
      { key: 'C', text: 'Typographic inconsistencies appear throughout multiple sections of the document.' },
      { key: 'D', text: 'The main conclusion contradicts the evidence presented in the body.' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 47,
    domain: 'Claude Features & Projects',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are reviewing items proposed for inclusion in a Project that supports policy summaries. Which two items are appropriate to include in the Project? (Select two.) Each correct answer presents part of the solution.',
    options: [
      { key: 'A', text: 'The summary format and the audience expectations the summaries must meet' },
      { key: 'B', text: 'The current policy library that the summaries are drawn from' },
      { key: 'C', text: 'Presentation slides from a recent team training session on internal communication standards' },
      { key: 'D', text: 'Active client case files maintained by a separate legal team for a different workstream' },
      { key: 'E', text: 'Employee onboarding records used in a separate HR workflow managed by the same team' },
    ],
    correctAnswers: ['A', 'B'],
  },
  {
    id: 48,
    domain: 'Claude Features & Projects',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'A manager is deciding what changes to make while conducting a Memory maintenance review for a long-running workflow. Which two actions best support Memory quality over time? (Select two.)',
    options: [
      {
        key: 'A',
        text: 'Delete all memories as the maintenance action to ensure a clean slate, then allow Claude to rebuild context organically through subsequent workflow runs.',
      },
      {
        key: 'B',
        text: 'Export the current memories as a backup before making changes, so prior context can be restored if a maintenance edit unintentionally removes information the workflow still depends on.',
      },
      {
        key: 'C',
        text: 'Leave all memories untouched on the basis that the workflow has been running consistently and no output-quality issues have been reported.',
      },
      { key: 'D', text: 'Disable Memory entirely to eliminate the risk of stale entries surfacing in future workflow runs.' },
      {
        key: 'E',
        text: 'Identify and edit or delete entries that are stale, inaccurate, or no longer relevant, and add context Claude has not automatically captured but the workflow continues to need.',
      },
    ],
    correctAnswers: ['B', 'E'],
  },
  {
    id: 49,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      "You are a content creator. A first response from Claude is accurate but uses inconsistent terminology that does not match your organization's glossary. Which iterative change addresses the issue most directly?",
    options: [
      { key: 'A', text: 'Increase the requested length so the inconsistent terminology appears more often.' },
      { key: 'B', text: 'Ask Claude to invent additional terms unrelated to the glossary.' },
      { key: 'C', text: 'Remove the topic from the prompt to avoid the terminology issue entirely.' },
      { key: 'D', text: "Provide the organization's glossary and instruct Claude to use only those terms throughout the response." },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 50,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'Before sharing a Claude-generated brief, an analyst is applying the AI Fluency Framework Discernment competency to evaluate it. Which review best reflects Discernment principles?',
    options: [
      {
        key: 'A',
        text: "Accept the brief on the basis that it reads fluently and the subject matter aligns with the analyst's professional knowledge of the topic.",
      },
      {
        key: 'B',
        text: 'Skip the source material check during review and rely on overall tone and logical flow as proxies for factual accuracy.',
      },
      {
        key: 'C',
        text: 'Review the opening paragraph and the conclusion of the brief, since these sections typically reflect the quality of the full document.',
      },
      {
        key: 'D',
        text: 'Conduct a systematic check of the brief against the task requirements, source material, and professional standards before sharing it.',
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 51,
    domain: 'Governance, Ethics & Escalation',
    type: 'single',
    requiredSelections: 1,
    prompt:
      "An associate is responding to an executive who claims that Claude will eliminate the need for any human review on customer-facing content. The executive is the budget approver for the team's AI tools. Which response is most appropriate?",
    options: [
      {
        key: 'A',
        text: "Escalate the executive's claim to a senior leader outside the team before responding directly, since the issue affects more than just the associate's team.",
      },
      {
        key: 'B',
        text: "Pilot the executive's proposal on a low-risk subset of customer-facing content first, and use the pilot results to make the case for retaining human review on higher-risk content.",
      },
      {
        key: 'C',
        text: "Defer to the executive's authority and remove the human review step from customer-facing content, monitoring the results closely for the first several weeks.",
      },
      {
        key: 'D',
        text: 'Acknowledge the productivity gains, then explain that human review remains essential on customer-facing content because of accuracy and brand risk, with specific examples.',
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 52,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are evaluating a Claude output that appears to contain hallucinated content. Which response step should be performed first when a hallucination is suspected?',
    options: [
      { key: 'A', text: 'Discard the entire output and regenerate the output with a fresh prompt.' },
      { key: 'B', text: "Document the hallucination pattern in the team's risk register for future reference." },
      { key: 'C', text: 'Notify the user community that the output contains a hallucinated claim.' },
      { key: 'D', text: 'Pinpoint the specific claim that appears to be unsupported by available evidence.' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 53,
    domain: 'Workflow Integration & Optimization',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are a project manager reviewing Claude usage approaches that teammates have proposed for a project workflow. Which two workflow steps are well-suited for Claude support? (Select two.) Each correct answer presents a complete solution.',
    options: [
      { key: 'A', text: 'Approving a final external press release without any human review' },
      { key: 'B', text: 'Issuing legally binding contractual commitments on behalf of the company' },
      { key: 'C', text: "Deciding promotion outcomes for staff based solely on the model's judgment" },
      { key: 'D', text: 'Synthesizing a literature review across many uploaded research documents' },
      { key: 'E', text: 'Drafting a structured project status update from a set of meeting notes' },
    ],
    correctAnswers: ['D', 'E'],
  },
  {
    id: 54,
    domain: 'Workflow Integration & Optimization',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are using Claude to redesign an employee onboarding workflow and must complete the high-level decomposition steps before specifying detailed artifacts. Which two decomposition steps must be completed BEFORE specifying exact email content and the schedule? (Select two.) Each correct answer presents part of the solution.',
    options: [
      { key: 'A', text: 'Pilot the onboarding workflow with a small cohort of new hires.' },
      { key: 'B', text: 'Identify the major phases of the onboarding experience.' },
      { key: 'C', text: 'Negotiate the onboarding budget with the finance department.' },
      { key: 'D', text: 'Define the overall objective of the onboarding experience.' },
      { key: 'E', text: 'Roll out the onboarding workflow to every new hire across the company.' },
    ],
    correctAnswers: ['B', 'D'],
  },
  {
    id: 55,
    domain: 'Workflow Integration & Optimization',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are optimizing a recurring Claude workflow and must complete the diagnostic steps before changing the workflow. Which two diagnostic steps must be completed BEFORE changing the recurring workflow? (Select two.) Each correct answer presents part of the solution.',
    options: [
      { key: 'A', text: 'Notify executive leadership of the projected savings from the optimization.' },
      { key: 'B', text: 'Identify the steps that contribute most to time, cost, or quality issues.' },
      { key: 'C', text: 'Deploy the updated workflow across the team and monitor for adoption issues.' },
      { key: 'D', text: "Measure the current workflow's quality, time, and cost across recent runs." },
      { key: 'E', text: "Document the revised workflow steps and update the team's standard operating procedures." },
    ],
    correctAnswers: ['B', 'D'],
  },
  {
    id: 56,
    domain: 'Workflow Integration & Optimization',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      "You are a project manager reviewing stakeholder messages that teammates have drafted about Claude's role in a workflow. Which two messages are appropriate for stakeholder communication about Claude? (Select two.) Each correct answer presents part of the solution.",
    options: [
      { key: 'A', text: 'A claim that Claude will handle every task without any human involvement' },
      { key: 'B', text: 'A claim that the model never makes errors and requires no quality review' },
      { key: 'C', text: 'An honest description of where Claude assists and where humans retain decisions' },
      { key: 'D', text: 'A clear statement of the limits and known failure modes of the integration' },
      { key: 'E', text: 'A vague reassurance that "the AI is taking care of it" without further detail' },
    ],
    correctAnswers: ['C', 'D'],
  },
  {
    id: 57,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A learning specialist is configuring a Claude Project for a recurring course-design workflow. Which configuration approach best leverages a Skill alongside other Project elements?',
    options: [
      {
        key: 'A',
        text: "Configure the Project with custom instructions that contradict the Skill's documented purpose, creating ambiguity about which guidance Claude should follow within the recurring course-design workflow.",
      },
      {
        key: 'B',
        text: 'Add the relevant Skill to the Project, upload the supporting knowledge sources, and write custom instructions that reference both the Skill and the knowledge.',
      },
      {
        key: 'C',
        text: 'Upload the supporting knowledge sources but disable the relevant Skill, eliminating the packaged capability the workflow needs and forcing each chat to reconstruct the procedure manually.',
      },
      {
        key: 'D',
        text: 'Add the Skill to the Project but omit the supporting knowledge sources and any custom instructions, so the Project lacks the reference content and persistent guidance the workflow requires.',
      },
    ],
    correctAnswers: ['B'],
  },
  {
    id: 58,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A customer-success team member is reviewing a Claude-generated customer health-check report against the agreed deliverable list. The report covers all five required topics, but the renewal-risk section names only one risk factor where the deliverable specification calls for renewal risk to be assessed across pricing, product fit, and stakeholder change. Which conclusion is best supported?',
    options: [
      {
        key: 'A',
        text: "The report's completeness cannot be assessed from the deliverable specification alone; the customer should review the output and confirm whether the renewal-risk depth is sufficient.",
      },
      {
        key: 'B',
        text: 'The report does not meet the deliverable specification because a section that addresses only one of three required risk dimensions counts as a missing section.',
      },
      {
        key: 'C',
        text: 'The report meets the deliverable specification because all five required topics appear and the renewal-risk section is present in the output.',
      },
      {
        key: 'D',
        text: 'The report meets the topic-level requirements but the renewal-risk section is under-scoped against the specification and should be expanded before delivery.',
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 59,
    domain: 'Workflow Integration & Optimization',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'An operations assistant is redesigning a recurring data-processing workflow step to use Code Execution. Which two design choices best support reliable integration? (Select two.)',
    options: [
      {
        key: 'A',
        text: 'Standardize the input file format the step expects, so each Code Execution run receives consistent input and produces comparable, verifiable output across recurring weekly cycles.',
      },
      {
        key: 'B',
        text: 'Vary the input file format from run to run to accommodate the different source systems that supply the data each week.',
      },
      {
        key: 'C',
        text: 'Embed the Code Execution step inside the workflow without documenting the expected output format or the fields it produces.',
      },
      {
        key: 'D',
        text: 'Eliminate the human review step that follows Code Execution, since the sandboxed environment already verifies that the code ran without errors.',
      },
      {
        key: 'E',
        text: 'Define a brief output-verification step in which a human reviewer confirms the computed result against an expected range or sanity check before the output advances to downstream consumers.',
      },
    ],
    correctAnswers: ['A', 'E'],
  },
  {
    id: 60,
    domain: 'Governance, Ethics & Escalation',
    type: 'single',
    requiredSelections: 1,
    isSequence: true,
    prompt:
      'You are a Claude associate running an ethics review on a Claude-assisted deliverable before publication. Which is the correct order of review steps?',
    steps: [
      { label: '(1)', text: 'Confirm that transparency requirements are met for the audience receiving the deliverable.' },
      { label: '(2)', text: 'Document the review outcome and any changes made.' },
      { label: '(3)', text: 'Identify the audience and the potential impact of the deliverable on that audience.' },
      { label: '(4)', text: 'Make targeted revisions or escalate if a concern requires more authority to resolve.' },
      { label: '(5)', text: 'Examine the content for unsupported generalizations, fairness concerns, and accuracy issues.' },
    ],
    options: [
      { key: 'A', text: '3, 5, 1, 4, 2' },
      { key: 'B', text: '3, 1, 5, 4, 2' },
      { key: 'C', text: '5, 3, 1, 4, 2' },
      { key: 'D', text: '1, 3, 5, 4, 2' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 61,
    domain: 'Model Selection & Capabilities',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A knowledge worker is explaining the cost, speed, and quality trade-offs across Claude models to a colleague. Which generalization correctly describes the trade-off?',
    options: [
      {
        key: 'A',
        text: 'More capable models generally consume less of the usage limit because their reasoning is more efficient, even though they run more slowly than lighter models.',
      },
      {
        key: 'B',
        text: 'More capable models generally consume more resources and run more slowly, while lighter models are usually faster and less expensive.',
      },
      {
        key: 'C',
        text: 'Lighter models consume more resources per request than more capable models because they always require multiple passes to match higher-model quality.',
      },
      {
        key: 'D',
        text: 'Speed and resource consumption are independent of model capability; the difference between Haiku, Sonnet, and Opus is reasoning depth alone.',
      },
    ],
    correctAnswers: ['B'],
  },
  {
    id: 62,
    domain: 'Prompting & Iteration',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'The first output from Claude is partially useful but has tone and detail issues. Which two refinement actions are most likely to produce a meaningfully better output? (Select two.) Each correct answer presents a complete solution.',
    options: [
      { key: 'A', text: 'Add a specific tone descriptor and a concrete audience to the prompt.' },
      { key: 'B', text: 'Provide an example of an output that meets the desired standard.' },
      { key: 'C', text: 'Resubmit the same prompt several times and select the best response.' },
      { key: 'D', text: 'Append the phrase "please do better" to the end of the original prompt.' },
      { key: 'E', text: 'Increase the temperature setting and resubmit the unchanged prompt.' },
    ],
    correctAnswers: ['A', 'B'],
  },
  {
    id: 63,
    domain: 'Model Selection & Capabilities',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are an HR specialist reviewing model choices made by colleagues for various tasks. Which two model choices represent appropriate matches between the model and the task? (Select two.) Each correct answer presents a complete solution.',
    options: [
      { key: 'A', text: 'A higher-capability model selected solely because it is the most expensive option' },
      { key: 'B', text: 'A higher-capability model for one-line keyword extraction at high request volume' },
      { key: 'C', text: 'A higher-capability model for complex multi-step legal reasoning under review' },
      { key: 'D', text: 'A lighter, faster model for nuanced multi-document strategic synthesis' },
      { key: 'E', text: 'A lighter, faster model for routine FAQ-style replies under tight latency budgets' },
    ],
    correctAnswers: ['C', 'E'],
  },
  {
    id: 64,
    domain: 'Governance, Ethics & Escalation',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are an HR specialist sorting potential ethical risks of a Claude-supported workflow. Which two risks pose the highest ethical concern in an HR-adjacent workflow? (Select two.) Each correct answer presents a complete solution.',
    options: [
      { key: 'A', text: 'A clerical typo in a routine internal calendar invitation' },
      { key: 'B', text: "Decisions that materially affect a person's employment without human accountability" },
      { key: 'C', text: 'Inconsistent tone and formatting across internal HR communications sent to employees' },
      { key: 'D', text: 'Outputs that systematically disadvantage members of a protected group' },
      { key: 'E', text: "Inconsistent use of the company's preferred dash style across documents" },
    ],
    correctAnswers: ['B', 'D'],
  },
  {
    id: 65,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a knowledge worker reviewing a Claude-generated brief that asserts a "well-known industry standard" without naming any source. How should this assertion be handled?',
    options: [
      { key: 'A', text: 'Strengthen the assertion by adding more confident wording.' },
      { key: 'B', text: 'Republish the brief unchanged because the claim sounds authoritative.' },
      { key: 'C', text: 'Accept the assertion because the phrase "well-known" is reassuring.' },
      { key: 'D', text: 'Treat the assertion as unverified, and either source it from an authoritative reference or remove it.' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 66,
    domain: 'Prompting & Iteration',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are a business analyst deciding which output-formatting and context-window practices to recommend to teammates. Which two practices represent effective use of the context window? (Select two.) Each correct answer presents part of the solution.',
    options: [
      { key: 'A', text: 'Reuse the same context block across multiple requests to avoid rebuilding it each time.' },
      { key: 'B', text: 'Paste full email threads related to the project into the context so the model has the complete conversational history.' },
      { key: 'C', text: 'Concatenate all source documents end-to-end with no separators between them.' },
      { key: 'D', text: 'Trim irrelevant material before submitting the request to keep the context focused.' },
      { key: 'E', text: 'Use clear section headers to separate different parts of the input material.' },
    ],
    correctAnswers: ['D', 'E'],
  },
  {
    id: 67,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'Claude turns a response into a separate Artifact rather than an inline chat reply mainly when the content is:',
    options: [
      { key: 'A', text: 'Substantial, self-contained, and reusable' },
      { key: 'B', text: 'A response that simply runs past a few paragraphs of prose' },
      { key: 'C', text: 'Written in a formal, professional tone' },
      { key: 'D', text: 'Generated during an active Research session' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 68,
    domain: 'Model Selection & Capabilities',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A Pro-plan user avoids Haiku 4.5 entirely, believing it is only a lesser model for people who cannot access better ones. Which statement corrects this?',
    options: [
      { key: 'A', text: 'Haiku 4.5 is offered mainly to Free-plan users as an entry-level option' },
      { key: 'B', text: 'Haiku 4.5 is best reserved for tasks needing the deepest reasoning' },
      { key: 'C', text: 'Haiku 4.5 produces the highest-quality reasoning of the four' },
      { key: 'D', text: 'Haiku 4.5 is the deliberate choice for quick, high-volume tasks' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 69,
    domain: 'Model Selection & Capabilities',
    type: 'single',
    requiredSelections: 1,
    prompt:
      "A business user is unsure which model to pick for typical everyday writing and analysis. According to Anthropic's guidance, which model is the recommended default?",
    options: [
      { key: 'A', text: 'Opus 4.8, reserved for complex high-stakes reasoning' },
      { key: 'B', text: 'Haiku 4.5, the fastest and lightest model' },
      { key: 'C', text: 'Sonnet 5, the balanced default for most work' },
      { key: 'D', text: 'Fable 5, the newest and most capable model' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 70,
    domain: 'Governance, Ethics & Escalation',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'For external-facing or sensitive content, Anthropic recommends disclosing AI involvement in addition to which other safeguard?',
    options: [
      { key: 'A', text: 'Qualified professional review before it reaches consumers' },
      { key: 'B', text: "Switching to the account's strongest available model" },
      { key: 'C', text: 'Attaching citations to the generated draft for source traceability' },
      { key: 'D', text: 'Turning off the model-improvement training toggle' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 71,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'Regenerating the same prompt gives you three noticeably different values for a key metric across three tries. You need a single reliable number for a finance summary due to leadership today. Given the inconsistency across regenerations, what is the most appropriate action?',
    options: [
      { key: 'A', text: 'Pick the value that appeared in two of the three tries' },
      { key: 'B', text: 'Use whichever value is closest to what you already expected' },
      { key: 'C', text: 'Average the three values and report the resulting mean figure' },
      { key: 'D', text: 'Treat the inconsistency as a warning; verify the source data' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 72,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A team plans to run a Research session for every routine status question in a daily workflow. What is the key cost consideration they should weigh?',
    options: [
      { key: 'A', text: 'Research runs on a separate budget that does not touch message limits' },
      { key: 'B', text: 'Research is unavailable on paid plans for daily use' },
      { key: 'C', text: 'Research consumes usage quota faster than a normal message' },
      { key: 'D', text: "Research lowers the account's usage limit ceiling for the rest of the day" },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 73,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A strategist needs both careful reasoning and heavy multi-source gathering for a detailed market-entry analysis. Which combination does the guidance support for this task?',
    options: [
      { key: 'A', text: 'Neither is needed, since a single Web Search covers everything' },
      { key: 'B', text: 'Brainstorming alone, since ideation naturally includes reasoning and sources' },
      { key: 'C', text: 'Research combined with Extended Thinking for reasoning plus source-gathering' },
      { key: 'D', text: 'Concise Style, which balances depth and brevity for you' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 74,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'One section of a long Markdown document in an Artifact needs a tone change for a different audience, while the rest is correct. What is the most appropriate way to revise it?',
    options: [
      { key: 'A', text: 'Regenerate the entire document from scratch with a new prompt' },
      { key: 'B', text: 'Start a new conversation and rebuild the whole document' },
      { key: 'C', text: 'Highlight the section and request a targeted edit of that part' },
      { key: 'D', text: 'Retry the original prompt to generate an alternate full version' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 75,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A prompt that has produced excellent results all week returns one oddly disorganized answer. The user believes the prompt itself is fine. What is the best first move?',
    options: [
      { key: 'A', text: 'Use Retry to regenerate a fresh answer to the prompt' },
      { key: 'B', text: 'Rewrite the prompt from scratch to prevent future errors' },
      { key: 'C', text: 'Switch to a more capable model for this request' },
      { key: 'D', text: 'Start a brand-new conversation and re-explain the whole task' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 76,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      "You're briefing stakeholders on where Claude's output needs extra scrutiny. Which single category should you tell them to always check against an authoritative primary source before use?",
    options: [
      { key: 'A', text: 'Formatting and layout choices in a routine internal draft memo' },
      { key: 'B', text: 'Brainstormed lists of rough, early-stage project ideas' },
      { key: 'C', text: 'Statistics, legal claims, citations, and direct quotes' },
      { key: 'D', text: 'Minor tone adjustments applied to a casual internal team message' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 77,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'Which of the following features lets a user build an interactive working mockup that iterates in its own side panel?',
    options: [
      { key: 'A', text: 'Styles, which set tone and format per conversation' },
      { key: 'B', text: 'Memory, which synthesizes background insights automatically' },
      { key: 'C', text: 'Web search, which returns quick factual lookups' },
      { key: 'D', text: 'Artifacts, which hold reusable, iterable content separately' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 78,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You enabled a custom Skill and a colleague worries it will bloat every prompt the way project instructions do. Which fact reassures them?',
    options: [
      { key: 'A', text: 'A Skill is injected into every prompt like instructions' },
      { key: 'B', text: 'A Skill overrides profile instructions across the whole account' },
      { key: 'C', text: 'A Skill can be created only by an org administrator' },
      { key: 'D', text: 'A Skill loads only when Claude judges the task relevant' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 79,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'With the Gmail connector active, a user asks Claude to prepare a reply to a vendor. Before actually creating that draft, the connector requires:',
    options: [
      { key: 'A', text: 'A one-time authorization that covers later email actions' },
      { key: 'B', text: "The user's explicit approval for that specific draft action" },
      { key: 'C', text: 'Admin sign-off before a reply draft can be generated' },
      { key: 'D', text: 'Nothing further, since the connector itself was already enabled' },
    ],
    correctAnswers: ['B'],
  },
  {
    id: 80,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      "A business user gets a vague, unhelpful first draft from Claude. According to Anthropic's guidance, what does an effective prompt most reliably need?",
    options: [
      { key: 'A', text: 'The most capable model paired with a high effort setting' },
      { key: 'B', text: 'Explicit context, a specific task, and output format' },
      { key: 'C', text: 'Forceful, capitalized wording that demands compliance' },
      { key: 'D', text: 'A single sweeping instruction covering the whole task' },
    ],
    correctAnswers: ['B'],
  },
  {
    id: 81,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'Within a single Project, which mechanism makes uploaded material available to every chat in that Project?',
    options: [
      { key: 'A', text: 'The Project knowledge base, shared across all chats' },
      { key: 'B', text: 'The conversation content of any one chat in the Project' },
      { key: 'C', text: 'The Project description field entered when creating the Project' },
      { key: 'D', text: 'A Custom Style applied to the current conversation only' },
    ],
    correctAnswers: ['A'],
  },
];

import { ExamQuestion } from '../types/exam';

export const QUESTIONS_PART_1: ExamQuestion[] = [
  {
    id: 1,
    domain: 'Governance, Ethics & Escalation',
    type: 'single',
    requiredSelections: 1,
    isSequence: true,
    prompt:
      'You are a knowledge worker deciding whether to escalate a Claude-generated output. Which is the correct order of decision steps?',
    steps: [
      { label: '1', text: 'Identify the audience and the impact of the output if it is wrong.' },
      { label: '2', text: 'Document the decision and the rationale for traceability.' },
      { label: '3', text: "Compare the output's risk profile to the organization's escalation criteria." },
      { label: '4', text: 'Decide whether to use, iterate further, or escalate.' },
      { label: '5', text: "Assess the output's accuracy, completeness, and any unverified claims." },
    ],
    options: [
      { key: 'A', text: '3, 1, 5, 4, 2' },
      { key: 'B', text: '1, 3, 5, 4, 2' },
      { key: 'C', text: '4, 3, 2, 1, 5' },
      { key: 'D', text: '5, 1, 3, 4, 2' },
    ],
    correctAnswers: ['B'],
  },
  {
    id: 2,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are writing system-level instructions for a Project that supports recurring writing tasks. Which step should be performed first when writing the system-level instructions?',
    options: [
      { key: 'A', text: 'Refine the drafted instructions based on observed gaps from validation runs.' },
      { key: 'B', text: 'Validate the drafted instructions against representative requests for the Project.' },
      { key: 'C', text: 'Distribute the finalized instructions to collaborators on the Project.' },
      { key: 'D', text: 'Define the purpose of the Project and the boundaries the instructions must respect.' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 3,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A knowledge worker is explaining how to use feedback to improve Claude-supported work over time. Which description is most accurate?',
    options: [
      {
        key: 'A',
        text: 'Capture general impressions after each run and apply them as broad prompt rewrites, since broad rewrites cover more potential issues than targeted changes.',
      },
      {
        key: 'B',
        text: 'Capture feedback as an aggregate quality score per run, since aggregate scores show whether quality is improving without requiring detail on individual issues.',
      },
      {
        key: 'C',
        text: 'Capture specific feedback after each run, translate it into targeted prompt or workflow changes, and observe whether subsequent runs improve.',
      },
      {
        key: 'D',
        text: 'Capture feedback only after several runs so patterns emerge from the volume of observations, then apply changes based on the patterns rather than any single run.',
      },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 4,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are an operations assistant asking Claude to summarize 200 weekly metric records across multiple regions. Which output format communicates the data most clearly?',
    options: [
      { key: 'A', text: 'A structured table with one record per row and one metric per column, sorted by region' },
      { key: 'B', text: 'A narrative summary organized by region, describing trends and notable records in prose' },
      { key: 'C', text: 'A series of regional narrative briefs, each describing weekly performance in paragraph form' },
      { key: 'D', text: 'A bulleted list of observations grouped by region without consistent metrics across entries' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 5,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'An analyst has been asked to compute summary statistics from an uploaded sales data file and produce a chart for a weekly report. Which output approach best fits the task?',
    options: [
      {
        key: 'A',
        text: 'Use Code Execution to perform the calculations and generate the chart, then verify the computed results against the source data before sharing the output.',
      },
      {
        key: 'B',
        text: 'Request a narrative description of the data in the chat response without computing values, leaving the summary statistics and the chart unproduced and the weekly report incomplete.',
      },
      {
        key: 'C',
        text: 'Ask Claude to estimate the summary statistics from a brief preview of the file, accepting unverified figures rather than running the calculations against the full uploaded dataset.',
      },
      {
        key: 'D',
        text: 'Produce a written placeholder for the chart in the chat response without generating the actual visualization, leaving the weekly report without the visual output it requires.',
      },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 6,
    domain: 'Workflow Integration & Optimization',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'An operations assistant is using Claude to support process optimization for an existing intake workflow. The assistant has access to the current process documentation and recent cycle-time data. Which activity best uses Claude to support this process optimization task?',
    options: [
      {
        key: 'A',
        text: 'Use Claude to interview each team member who works on the intake process and synthesize the interview output into a redesigned workflow.',
      },
      {
        key: 'B',
        text: 'Map the current intake process, identify likely bottlenecks based on the cycle-time data, and propose optimization options for human review.',
      },
      {
        key: 'C',
        text: 'Apply Claude to predict the cycle-time impact of each proposed change and rank them so the team can implement improvements in priority order.',
      },
      {
        key: 'D',
        text: 'Generate an optimized version of the intake process based on industry benchmarks, then compare it to the current process to identify gaps.',
      },
    ],
    correctAnswers: ['B'],
  },
  {
    id: 7,
    domain: 'Governance, Ethics & Escalation',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A knowledge worker is explaining the purpose of an organizational AI governance framework to a colleague. Which description is most accurate?',
    options: [
      {
        key: 'A',
        text: 'A governance framework documents the AI policies the organization is legally required to adopt, focusing on regulatory compliance rather than day-to-day use.',
      },
      {
        key: 'B',
        text: 'A governance framework defines the training every employee must complete before using AI tools, with separate requirements for each tool the organization licenses.',
      },
      {
        key: 'C',
        text: 'A governance framework lists the AI tools the organization licenses and the cost of each, so users can pick the most cost-effective tool for each task.',
      },
      {
        key: 'D',
        text: 'A governance framework defines approved tools, allowed data, required reviews, and reporting paths so AI is used consistently and accountably.',
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 8,
    domain: 'Claude Features & Projects',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are organizing connected data sources for a team and must complete the planning steps before authorizing any connection. Which two planning steps must be completed BEFORE authorizing a new Connector? (Select two.) Each correct answer presents part of the solution.',
    options: [
      { key: 'A', text: 'Decommission any unused legacy Connectors that may still be authorized.' },
      { key: 'B', text: 'Migrate every existing report off the prior data source onto the new Connector.' },
      { key: 'C', text: "Confirm the data classification of the source and the team's permission to use it." },
      { key: 'D', text: 'Confirm the Connector is on the approved-vendor list maintained by IT.' },
      { key: 'E', text: 'Train every team member on the new Connector through formal training sessions.' },
    ],
    correctAnswers: ['C', 'D'],
  },
  {
    id: 9,
    domain: 'Governance, Ethics & Escalation',
    type: 'single',
    requiredSelections: 1,
    prompt:
      "An HR associate is preparing to use Claude on a sensitive personnel matter. The organization's AI policy explicitly states that information related to ongoing investigations must not be entered into AI tools. Which response best aligns with the policy?",
    options: [
      {
        key: 'A',
        text: 'Enter the investigation-related information into Claude only after the investigation closes, since the policy applies during the investigation period.',
      },
      {
        key: 'B',
        text: "Enter a paraphrased version of the investigation-related information that removes identifying details, since paraphrasing addresses the spirit of the policy.",
      },
      {
        key: 'C',
        text: "Enter the investigation-related information into Claude in an Incognito chat, since Incognito chats do not retain information and therefore fall outside the policy's intent.",
      },
      {
        key: 'D',
        text: 'Refrain from entering investigation-related information into Claude and consult HR leadership for an approved alternative way to handle the matter.',
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 10,
    domain: 'Model Selection & Capabilities',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      "You are an operations lead mapping production tasks to Claude model strengths to set realistic expectations. Which two production tasks fit Claude's strengths most clearly? (Select two.) Each correct answer presents a complete solution.",
    options: [
      { key: 'A', text: 'Synthesizing a single executive summary across many long source documents' },
      { key: 'B', text: 'Monitoring a live sensor data stream and flagging anomalies as they occur in real time' },
      { key: 'C', text: 'Drafting a tone-and-audience-aware customer-facing email under human review' },
      { key: 'D', text: "Issuing a binding legal determination based solely on Claude's analysis of case documents" },
      { key: 'E', text: 'Calculating the precise settlement value of a derivative contract using live market inputs' },
    ],
    correctAnswers: ['A', 'C'],
  },
  {
    id: 11,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are configuring a new Claude Project for a specific recurring workload. Which Project configuration step should be performed first?',
    options: [
      { key: 'A', text: 'Add reference materials and instructions that the Project will rely on.' },
      { key: 'B', text: 'Invite collaborators to the Project and confirm the appropriate access levels.' },
      { key: 'C', text: 'Test the configured Project on a representative request from the workload.' },
      { key: 'D', text: 'Define the purpose of the Project and the recurring tasks it must support.' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 12,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a knowledge worker who decomposed a "draft a board memo" request into fifteen tiny steps and noticed the output now feels disjointed because related ideas were split apart. Which adjustment is most appropriate?',
    options: [
      { key: 'A', text: 'Remove all sequencing so the steps run in random order.' },
      { key: 'B', text: 'Consolidate related steps into fewer cohesive sections that group naturally connected ideas.' },
      { key: 'C', text: 'Combine the original request back into one unstructured sentence.' },
      { key: 'D', text: 'Subdivide each tiny step into ten more tiny steps for additional precision.' },
    ],
    correctAnswers: ['B'],
  },
  {
    id: 13,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A knowledge worker often switches between Claude and another AI service while working on a long-running project. Which Claude feature most directly reduces repetitive context-setting between sessions?',
    options: [
      {
        key: 'A',
        text: 'Rely on a single static Artifact pasted into each chat as the only continuity mechanism, ignoring the Memory feature that is purpose-built for retaining work-relevant context across sessions.',
      },
      {
        key: 'B',
        text: 'Disable Memory entirely and re-paste the same context paragraphs at the start of every Claude session, even though Memory is designed to retain that context across conversations automatically.',
      },
      {
        key: 'C',
        text: 'Open every Claude session in Incognito mode, which prevents the conversation from contributing to Memory and therefore eliminates the cross-session continuity the project would benefit from.',
      },
      {
        key: 'D',
        text: "Enable Memory and use the import capability to bring relevant context from the other AI service into Claude as a starting point for the project's work.",
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 14,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      "You are a project lead reviewing a teammate's habit of using the same prompt template for every task regardless of type. Which feedback is most warranted?",
    options: [
      { key: 'A', text: 'The habit is ideal because a single template guarantees consistent quality across all task types.' },
      {
        key: 'B',
        text: 'The prompting strategy should be adapted to each task type because one template does not produce equally strong outputs across all tasks.',
      },
      { key: 'C', text: 'The prompting strategy should not change between tasks because adapting it wastes time and adds no value.' },
      { key: 'D', text: 'Task type has no effect on the appropriate prompting strategy.' },
    ],
    correctAnswers: ['B'],
  },
  {
    id: 15,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You received a vague request to "look at our pricing." After discovery, the goal is confirmed: produce a structured competitor-pricing summary the team can act on, not new pricing ideas. Which strategy best fits the clarified task?',
    options: [
      {
        key: 'A',
        text: "Use a comparative analysis strategy that contrasts the company's pricing against a single named competitor, since pairwise comparison produces the clearest output.",
      },
      {
        key: 'B',
        text: 'Use a divergent brainstorming approach to generate a wide range of possible competitor-pricing observations, then narrow to the most likely ones.',
      },
      {
        key: 'C',
        text: 'Use an open conversational strategy that explores competitor pricing iteratively across several prompts, allowing the structure to emerge from the conversation.',
      },
      {
        key: 'D',
        text: 'Use a research strategy that gathers structured information about competitor pricing, names sources, and notes confidence in each finding.',
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 16,
    domain: 'Governance, Ethics & Escalation',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are an HR specialist reviewing data items proposed for inclusion in a Claude prompt. Which two data items are appropriate to include in a Claude prompt for a routine task? (Select two.) Each correct answer presents a complete solution.',
    options: [
      { key: 'A', text: 'A redacted job description that the model will adapt for a posting.' },
      { key: 'B', text: "Accommodation request notes from an employee's HR file needed to draft a role-adjustment memo." },
      {
        key: 'C',
        text: 'Employee identification numbers and hire dates for the team roster included to help Claude personalize onboarding communications.',
      },
      {
        key: 'D',
        text: 'A compensation-band summary that includes employee names and current salary figures for a specific team.',
      },
      { key: 'E', text: 'An anonymized summary of an HR policy that the model will rephrase.' },
    ],
    correctAnswers: ['A', 'E'],
  },
  {
    id: 17,
    domain: 'Prompting & Iteration',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      'You are a marketing manager using Claude to ideate concepts for a campaign and must complete the framing steps before generating concepts. Which two framing steps must be completed BEFORE asking Claude to generate concepts? (Select two.) Each correct answer presents part of the solution.',
    options: [
      { key: 'A', text: 'Review the Claude-generated concepts and select the two strongest for further development.' },
      { key: 'B', text: 'Define the brand voice and the audience the concepts will address.' },
      { key: 'C', text: 'Define the goal of the campaign and its success metrics.' },
      { key: 'D', text: 'Select a finalist concept and prepare it for stakeholder approval.' },
      { key: 'E', text: 'Schedule the campaign launch and rollout dates with the agency.' },
    ],
    correctAnswers: ['B', 'C'],
  },
  {
    id: 18,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a product designer using Claude in a solution-design exercise. Which solution-design step should be performed first when using Claude?',
    options: [
      { key: 'A', text: 'Generate candidate solution concepts using Claude across diverse styles.' },
      { key: 'B', text: 'Produce detailed mock-ups of the chosen solution for stakeholder review.' },
      { key: 'C', text: 'Compare the candidate concepts against the constraints and select a finalist.' },
      { key: 'D', text: 'Articulate the problem the solution must address and the constraints in play.' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 19,
    domain: 'Governance, Ethics & Escalation',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a customer-success manager considering whether to escalate a Claude-generated response. Which factor most strongly raises the impact of the output and supports escalation before external use?',
    options: [
      { key: 'A', text: "The response is an internal draft summarizing the associate's notes from a customer call for their own reference." },
      { key: 'B', text: 'The response is a brief internal announcement about an upcoming team all-hands meeting.' },
      { key: 'C', text: 'The response is an unchanged draft for a paying customer that includes a service-level commitment.' },
      { key: 'D', text: 'The response is a casual rephrasing of an internal team status update.' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 20,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are reviewing a Claude-generated report whose tone is confident throughout. Which question best separates plausibility from verification?',
    options: [
      { key: 'A', text: 'Can each specific claim be traced to a credible source or to the supplied input material?' },
      { key: 'B', text: 'Does the response cover the topic comprehensively based on its length and section count?' },
      { key: 'C', text: 'Does the response open with a clear, well-framed statement of the main finding?' },
      { key: 'D', text: 'Does the response use varied sentence structure across sections?' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 21,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A Claude associate is incorporating reviewer feedback that named two specific issues with a Claude-drafted brief. The rest of the brief was accepted as written. Which next step is most likely to produce a strong revision?',
    options: [
      {
        key: 'A',
        text: 'Address the two specific issues and also revise unrelated sections to maintain a consistent voice across the brief after the edits.',
      },
      {
        key: 'B',
        text: 'Rewrite the brief from scratch incorporating the two specific issues, since starting fresh integrates the feedback more cleanly than targeted edits.',
      },
      {
        key: 'C',
        text: 'Address the two specific issues directly, leave unrelated parts unchanged, and document the changes for the next review.',
      },
      {
        key: 'D',
        text: 'Address the two specific issues and add a third improvement the associate identified, since combining reviewer feedback with self-identified improvements is more efficient.',
      },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 22,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a communications manager validating a Claude-generated newsletter that includes a specific industry growth figure. The figure appears in three trade-press articles, but none of them link to the underlying study. Which validation step is correct?',
    options: [
      { key: 'A', text: 'Accept the figure because three trade-press articles repeat it.' },
      { key: 'B', text: 'Remove the source attribution and present the figure as common knowledge.' },
      { key: 'C', text: 'Locate the original study referenced by the trade-press articles and verify the figure in the primary source.' },
      { key: 'D', text: 'Use the highest figure across the three articles to make the newsletter more compelling.' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 23,
    domain: 'Workflow Integration & Optimization',
    type: 'single',
    requiredSelections: 1,
    isSequence: true,
    prompt:
      'You are a process consultant integrating Claude into an existing weekly workflow. Which is the correct order of integration steps?',
    steps: [
      { label: '1', text: 'Pilot the integrated workflow with a small group and gather feedback.' },
      { label: '2', text: 'Document the current workflow steps, owners, and decision points.' },
      { label: '3', text: 'Update the documented workflow and roll it out to the broader team.' },
      { label: '4', text: 'Identify the steps where Claude can augment work and where humans must remain.' },
      { label: '5', text: 'Define the inputs Claude needs, the outputs Claude returns, and the hand-offs around each step.' },
    ],
    options: [
      { key: 'A', text: '2, 4, 5, 1, 3' },
      { key: 'B', text: '2, 5, 4, 1, 3' },
      { key: 'C', text: '4, 2, 5, 1, 3' },
      { key: 'D', text: '1, 2, 4, 5, 3' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 24,
    domain: 'Model Selection & Capabilities',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are an operations assistant selecting a model for a recurring meeting-summary task that does not require deep reasoning and runs at moderate volume. Which selection best balances cost, speed, and quality?',
    options: [
      { key: 'A', text: 'Haiku, which is suitable only when the task requires the fastest possible turnaround.' },
      { key: 'B', text: 'Opus, which prioritizes depth at higher latency and rate-limit consumption.' },
      { key: 'C', text: 'Sonnet, which provides solid quality at moderate latency and rate-limit consumption for everyday work.' },
      { key: 'D', text: 'A custom model, which the Associate-level user would need to build and train independently.' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 25,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'An HR business partner is configuring two separate Projects for two distinct client engagements. Which configuration best prevents context bleed between the two engagements?',
    options: [
      {
        key: 'A',
        text: "Set up each Project with its own distinct memory context, knowledge sources, and instructions, and verify that information from one Project does not appear in the other Project's responses.",
      },
      {
        key: 'B',
        text: "Use a single shared Project for both client engagements with combined memory, knowledge sources, and instructions, on the assumption that Claude will keep the two clients' contexts separate without configuration.",
      },
      {
        key: 'C',
        text: 'Configure both Projects to share the same memory context to reduce setup effort, even though shared memory between unrelated client engagements is precisely the configuration that produces context bleed.',
      },
      {
        key: 'D',
        text: "Skip Project configuration entirely and use general chats for both engagements, which provides no scoped memory contexts and offers no structural separation between the two clients' work streams.",
      },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 26,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    isSequence: true,
    prompt:
      'You are reviewing a Claude-generated competitor brief for unsupported claims. Which is the correct order of review steps?',
    steps: [
      { label: '1', text: 'Cross-check each specific claim against the supplied source material or trusted external references.' },
      { label: '2', text: 'Decide whether to correct, re-prompt, or escalate based on the findings.' },
      { label: '3', text: 'Document each unsupported or inconsistent claim with its location and severity.' },
      { label: '4', text: 'Identify the specific factual claims, statistics, and citations in the brief.' },
      { label: '5', text: 'Read the brief from beginning to end and flag any claims that feel surprising.' },
    ],
    options: [
      { key: 'A', text: '5, 1, 4, 3, 2' },
      { key: 'B', text: '1, 4, 5, 3, 2' },
      { key: 'C', text: '5, 4, 1, 3, 2' },
      { key: 'D', text: '4, 5, 1, 3, 2' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 27,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A business analyst has been asked to use Claude to extract requirements from a recorded stakeholder interview transcript. The transcript is approximately 90 minutes long and covers multiple topics. Which approach is most likely to produce a usable structured output?',
    options: [
      {
        key: 'A',
        text: 'Provide the transcript along with a structured prompt that requests must-haves, nice-to-haves, open questions, and conflicts as separate sections.',
      },
      {
        key: 'B',
        text: 'Provide the transcript and ask Claude to produce a single ranked list of requirements, since a single list is easier for stakeholders to review than separate sections.',
      },
      {
        key: 'C',
        text: 'Provide the transcript and ask Claude to summarize it; extract requirements from the summary in a second pass since two passes catch more detail.',
      },
      {
        key: 'D',
        text: 'Provide the transcript and ask Claude to produce a chronological list of every statement that contains a verb, then classify each statement as a requirement or not.',
      },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 28,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A senior manager is reviewing a colleague\'s habit of never updating their team\'s Project configurations because "if it works once, it works forever." Which feedback is most warranted?',
    options: [
      {
        key: 'A',
        text: 'Configurations should be updated only when output quality visibly degrades, since proactive updates risk introducing regressions in working configurations.',
      },
      {
        key: 'B',
        text: 'Configurations should be left alone if the team is satisfied with current outputs, and any required updates should be handled at the chat level rather than the Project level.',
      },
      {
        key: 'C',
        text: 'Configurations should be reviewed and updated periodically because policies, terminology, and source documents change over time, even when output quality has not visibly degraded.',
      },
      {
        key: 'D',
        text: 'Configurations should be updated on a fixed schedule regardless of whether the underlying policies and source documents have changed, since regular maintenance prevents drift.',
      },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 29,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are an analyst reviewing a Claude response that addresses two of three required questions and skips the third. Which prompt element most likely needs strengthening?',
    options: [
      { key: 'A', text: 'The context provided to Claude should be expanded with additional background detail about the subject matter.' },
      { key: 'B', text: "The output format should be revised to allow Claude to determine the appropriate structure for each question's answer." },
      { key: 'C', text: 'The role assigned to Claude should be changed to a more specialized expert persona to increase response depth.' },
      { key: 'D', text: 'The task statement should explicitly enumerate the three required questions and require an answer to each.' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 30,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    isSequence: true,
    prompt:
      'You are a Claude associate troubleshooting a recurring poor output. Which is the correct order of diagnostic steps?',
    steps: [
      { label: '(1)', text: 'Form a hypothesis about which prompt element most likely caused the deficiency.' },
      { label: '(2)', text: 'Apply a single targeted change and observe the effect on the output.' },
      { label: '(3)', text: 'Read the output end to end and identify the specific deficiency.' },
      { label: '(4)', text: 'Compare the deficient output to the prompt to spot mismatches between input and output.' },
      { label: '(5)', text: 'Document the root cause and the resolution for future reference.' },
    ],
    options: [
      { key: 'A', text: '1, 3, 4, 2, 5' },
      { key: 'B', text: '4, 3, 1, 2, 5' },
      { key: 'C', text: '3, 1, 4, 2, 5' },
      { key: 'D', text: '3, 4, 1, 2, 5' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 31,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A finance consultant is adapting a Claude-generated narrative for a quarterly investor update. Investors have a fixed time window for the call and expect the headline result and forward outlook to be clear early. Which adaptation is most appropriate for this audience?',
    options: [
      {
        key: 'A',
        text: "Lead with the quarter's operational highlights, present the financial result in the middle for context, and close with the forward outlook.",
      },
      {
        key: 'B',
        text: 'Lead with the forward outlook, since investors are most interested in what comes next, and present the headline result and drivers afterward.',
      },
      { key: 'C', text: 'Lead with the headline result, present the key drivers concisely, and close with the forward outlook.' },
      {
        key: 'D',
        text: "Lead with a chronological recap of the quarter's events, present the headline result at the natural end of the recap, and conclude with the forward outlook.",
      },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 32,
    domain: 'Governance, Ethics & Escalation',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a bank manager presented with a request to use Claude as the sole decision-maker on customer credit-line approvals. Which response is most appropriate?',
    options: [
      { key: 'A', text: 'Accept the sole-decision-maker design because Claude can process applications faster than a human review team.' },
      { key: 'B', text: 'Implement the design on a pilot basis and notify compliance only if issues arise during production use.' },
      { key: 'C', text: 'Decline the sole-decision-maker design and propose Claude assisting analysts who retain decision authority.' },
      { key: 'D', text: 'Expand the design so Claude both evaluates applications and issues final approval notices to customers directly.' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 33,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a research associate preparing inputs for a long task that references two lengthy regulatory documents, but only specific sections apply. Which approach best preserves context-window capacity?',
    options: [
      { key: 'A', text: 'Extract only the relevant sections from each document and include those, omitting unrelated chapters.' },
      { key: 'B', text: 'Paste the full text of both documents without trimming to maximize the available material.' },
      { key: 'C', text: 'Split each document into one-character pieces and provide them one at a time.' },
      { key: 'D', text: 'Skip the documents entirely and rely on Claude to invent the missing context.' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 34,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A finance manager must select a Claude feature for a task that requires deterministic calculations across a multi-tab spreadsheet. Which selection best fits the requirement?',
    options: [
      {
        key: 'A',
        text: 'Use a standard chat prompt for the calculations, which generates text without running code and does not produce the reproducible computational output the multi-tab calculation task requires.',
      },
      {
        key: 'B',
        text: 'Use the Research feature for the calculations, which gathers and synthesizes external sources and is not the appropriate feature for deterministic computation on an uploaded spreadsheet.',
      },
      {
        key: 'C',
        text: 'Use an Artifact alone for the calculations, which provides a stable editable surface for the result but does not perform the deterministic computation that Code Execution would run.',
      },
      {
        key: 'D',
        text: 'Use Code Execution, which runs code in a sandbox to perform calculations on the uploaded file and produce outputs the associate can verify.',
      },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 35,
    domain: 'Verification & Output Quality',
    type: 'single',
    requiredSelections: 1,
    isSequence: true,
    prompt:
      'You are a business analyst evaluating a Claude-generated business case against the agreed acceptance criteria. Which is the correct order of evaluation steps?',
    steps: [
      { label: '(1)', text: 'Compare the business case with the source data and required topics.' },
      { label: '(2)', text: 'Document gaps and inaccuracies for follow-up or correction.' },
      { label: '(3)', text: 'Restate the acceptance criteria for the business case.' },
      { label: '(4)', text: 'Decide whether to use the business case, iterate, or escalate.' },
      { label: '(5)', text: 'Read the business case from beginning to end to form an initial impression.' },
    ],
    options: [
      { key: 'A', text: '3, 1, 5, 2, 4' },
      { key: 'B', text: '3, 5, 1, 2, 4' },
      { key: 'C', text: '5, 3, 1, 2, 4' },
      { key: 'D', text: '1, 3, 5, 2, 4' },
    ],
    correctAnswers: ['A'],
  },
  {
    id: 36,
    domain: 'Claude Features & Projects',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A support representative is configuring a Project for drafting customer-facing apology emails after service outages. The current custom instructions tell Claude to "be empathetic and casual, keep it short, and offer a goodwill credit." The customer-service team has flagged that recent drafts have been too brief, have offered goodwill credits in cases where policy does not allow them, and have used contractions that the brand voice guide prohibits. Which adjustment best aligns the configuration to the use case?',
    options: [
      {
        key: 'A',
        text: 'Replace "be empathetic and casual" with "match the brand voice guide," remove the instruction to offer goodwill credits, and let each draft determine its own length based on the incident.',
      },
      {
        key: 'B',
        text: 'Move the brand voice guide and the goodwill-credit policy into the Project knowledge base and rely on the documents alone to govern tone, length, and credit decisions, without changing the custom instructions.',
      },
      {
        key: 'C',
        text: 'Specify the brand voice attributes (empathetic, formal, no contractions), set a minimum length, and instruct Claude to recommend a goodwill credit only when the attached eligibility policy permits one.',
      },
      {
        key: 'D',
        text: 'Keep the existing instructions and add a sentence telling Claude to consult the brand voice guide and the goodwill-credit policy that are attached to the Project knowledge base.',
      },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 37,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are refining a prompt over several iterations. The output drifts further from the requested template with each change. Which step is most appropriate?',
    options: [
      { key: 'A', text: 'Discard all prior versions and start with no record of what worked.' },
      { key: 'B', text: 'Continue making large simultaneous changes until the output happens to align.' },
      { key: 'C', text: 'Revert to the version of the prompt that produced the closest match and adjust from that baseline.' },
      { key: 'D', text: 'Stop iterating and accept the most off-target version.' },
    ],
    correctAnswers: ['C'],
  },
  {
    id: 38,
    domain: 'Workflow Integration & Optimization',
    type: 'multi',
    requiredSelections: 2,
    prompt:
      "You are a communications specialist preparing to describe Claude's role in a workflow to multiple stakeholder groups and must complete the preparation steps before drafting messages. Which two preparation steps must be completed BEFORE drafting the stakeholder messages? (Select two.) Each correct answer presents part of the solution.",
    options: [
      { key: 'A', text: 'Archive the drafted messages in the corporate communications repository.' },
      { key: 'B', text: 'Identify the stakeholder groups and what each group needs to understand.' },
      { key: 'C', text: "Define the key facts about Claude's role and the boundaries that apply." },
      { key: 'D', text: 'Send the drafted messages out and gather feedback for revision.' },
      { key: 'E', text: 'Schedule a follow-up forum to handle questions raised by the messages.' },
    ],
    correctAnswers: ['B', 'C'],
  },
  {
    id: 39,
    domain: 'Prompting & Iteration',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'You are a marketing manager using Claude to research a new market segment. Which research step should be performed first?',
    options: [
      { key: 'A', text: 'Generate a final research report combining every Claude output produced.' },
      { key: 'B', text: 'Submit a series of Claude prompts to gather information across the segment.' },
      { key: 'C', text: 'Validate the gathered information against authoritative external sources.' },
      { key: 'D', text: 'Define the specific research questions that must be answered for the segment.' },
    ],
    correctAnswers: ['D'],
  },
  {
    id: 40,
    domain: 'Workflow Integration & Optimization',
    type: 'single',
    requiredSelections: 1,
    prompt:
      'A Claude associate is identifying the bottleneck in a content workflow that takes too long to publish. The workflow has five steps: research, drafting, internal review, legal review, and publication. There is cycle-time data for each step from the past month. Which signal most directly identifies the bottleneck?',
    options: [
      { key: 'A', text: 'The step with the longest queue or the largest backlog of items waiting to enter it.' },
      { key: 'B', text: 'The step where individual contributors report the highest workload in their weekly status updates.' },
      { key: 'C', text: "The step with the highest average cycle time per item across the past month's runs." },
      {
        key: 'D',
        text: 'The step most recently added to the workflow, based on the assumption that process changes introduce the most friction.',
      },
    ],
    correctAnswers: ['A'],
  },
];

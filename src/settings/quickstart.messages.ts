import type { QuickstartProblem } from "./quickstart.types";
// - Marks: **bold**, `code`, [button label] (see quickstart.utils).
export const QUICKSTART_SETUP = "Set up";
export const QUICKSTART_STEPS = [
  "On your Windows rig, open this address in a web browser and run the **My Rig Host** installer:",
  "Open **My Rig Host** on the rig. Under **Service**, **Status** shows the rig's address, for example `192.168.1.20`, and **Port** its port.",
  "Choose [Add Rig] and enter that address and port, then go to the next step. The rig shows an **8-digit code** in a Windows notification: type it here to pair.",
];
export const QUICKSTART_WAKE = "Waking the rig";
export const QUICKSTART_WAKE_TEXT =
  "Start uses **Wake-on-LAN**. Turn it on in the rig's BIOS or UEFI, and in Windows under:";
export const QUICKSTART_WAKE_PATH =
  "`Device Manager → network adapter → Power Management and Advanced`";
export const QUICKSTART_WAKE_PROBLEM: QuickstartProblem = {
  problem: "The rig doesn't wake from a full shutdown",
  fixes: ["Turn off **Fast startup** in Windows power options."],
};
export const QUICKSTART_TROUBLE = "Troubleshooting";
export const QUICKSTART_PROBLEMS: QuickstartProblem[] = [
  {
    problem: "Rig is unreachable",
    fixes: [
      "Check that the rig is on.",
      "Check that My Rig Host shows the service as running.",
      "Check that the Deck and the rig are on the same network.",
    ],
  },
  {
    problem: "No code appears on the rig",
    fixes: [
      "Allow notifications for My Rig Host in Windows and turn off **Do not disturb**.",
    ],
  },
  {
    problem: "Stop only shows a notification on the rig",
    fixes: ["**Test mode** is on in My Rig Host."],
  },
  {
    problem: "The port was changed in My Rig Host",
    fixes: ["Edit the rig here and enter the new port."],
  },
];

/**
 * Terms of Use and Privacy Policy (English).
 * DRAFT written from what the site really does. Have it reviewed before relying on it legally.
 * Must mirror legal.pt.ts.
 */
export const legalEn = {
  kicker: 'Legal',
  updated: 'Last updated: November 30, 2026',
  contact: 'Questions about these terms or your data: {email}.',
  seeAlso: 'See also',
  terms: {
    title: 'Terms of Use',
    intro:
      'These terms explain how you can use CubeVerse, a free, independent website for learning to solve the Rubik’s Cube and timing your solves. By creating an account or using the site, you agree to them.',
    sections: [
      {
        h: '1. What CubeVerse offers',
        p: [
          'Lessons for beginners, a speedcubing timer, statistics about your solves, and pages about the history of the cube and the WCA.',
          'The site is free. There are no plans, payments or subscriptions.',
        ],
      },
      {
        h: '2. Your account',
        p: [
          'You need an account only to keep your times and lesson progress in sync between devices. Everything else works without one.',
          'Use a real email address you can access, keep your password to yourself, and tell us if you think someone else used your account. You are responsible for what happens in your account.',
          'You can delete your account at any time from your profile page. Deleting it removes your times and lesson progress from our servers.',
        ],
      },
      {
        h: '3. Acceptable use',
        p: [
          'Do not try to break, overload or get around the security of the site, access other people’s accounts or data, or use the site for anything illegal.',
          'We may suspend or remove accounts that break these rules.',
        ],
      },
      {
        h: '4. Content and trademarks',
        p: [
          'The lessons, texts, design and code of CubeVerse belong to the project. You may use them for your own learning; do not copy the site or republish its content as your own.',
          'Rubik’s Cube is a registered trademark of Spin Master Ltd. CubeVerse is an independent project, not affiliated with Rubik’s or the World Cube Association. Records and historical facts are shown for information only; official results are those published by the WCA.',
        ],
      },
      {
        h: '5. No guarantees',
        p: [
          'CubeVerse is offered “as is”. We work to keep it online and your data safe, but we cannot promise the site will always be available or free of errors. Keep your own copy of anything you cannot afford to lose.',
          'As far as the law allows, CubeVerse is not liable for indirect losses caused by using or being unable to use the site.',
        ],
      },
      {
        h: '6. Changes',
        p: [
          'We may update these terms as the site changes. The date at the top shows the latest version. If a change is important, we will tell signed-in users on the site.',
          'These terms are governed by the laws of Brazil.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    intro:
      'This policy explains what data CubeVerse collects, why, where it is kept and what you can do about it, in line with Brazil’s General Data Protection Law (LGPD).',
    sections: [
      {
        h: '1. What we collect',
        p: [
          'Account: your name, your email address and your password. The password is never stored as text: our sign-in provider keeps only a secure hash of it.',
          'Practice data, when you are signed in: your timer sessions, each solve (time, penalty, puzzle, scramble and date) and which lessons you finished.',
          'Technical data: like any website, the servers that deliver the pages record basic request information (such as IP address and browser) for security and to keep the service running.',
        ],
      },
      {
        h: '2. What stays only on your device',
        p: [
          'Your language, timer preferences and, if you are not signed in, your times and lesson progress are kept in your browser’s local storage. They never leave your device unless you sign in, in which case they are added to your account.',
          'We do not use advertising or tracking cookies, and we do not use analytics tools.',
        ],
      },
      {
        h: '3. Why we use it',
        p: [
          'Only to run the site for you: to sign you in, keep your times and progress on every device, show your statistics, and send emails you need (confirming your address and resetting your password).',
          'The legal basis is the performance of the service you asked for when you created your account.',
          'We do not sell your data, share it for advertising, or use it to build profiles about you.',
        ],
      },
      {
        h: '4. Who handles it for us',
        p: [
          'Supabase: accounts, sign-in, emails and the database where your times and progress are stored.',
          'Vercel: hosting of the website.',
          'Google Fonts: the site’s fonts are loaded from Google’s servers, which receive your IP address when they are downloaded.',
          'These providers may store data outside Brazil, with the safeguards they offer under their own terms.',
        ],
      },
      {
        h: '5. How long we keep it',
        p: [
          'Your account and practice data are kept while your account exists. When you delete your account, they are removed from our database at once. Copies in our providers’ backups disappear as those backups expire.',
        ],
      },
      {
        h: '6. Your rights',
        p: [
          'Under the LGPD you can ask to confirm, access, correct, export or delete your data, and withdraw your consent.',
          'You can see your data on your profile and delete your account and all your data yourself from the profile page, at any time.',
        ],
      },
      {
        h: '7. Security and children',
        p: [
          'Connections are encrypted (HTTPS), each account can read only its own data, and administrative keys are never sent to your browser.',
          'Children under 13 should create an account only with the consent of a parent or guardian.',
        ],
      },
    ],
  },
}

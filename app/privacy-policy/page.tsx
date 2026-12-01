import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Lomax Builders",
  description: "Privacy Policy for Lomax Builders Inc., including personal information and text messaging privacy.",
};

export default function Page() {
  return (
    <LegalPage title="Privacy Policy">
      <p>Lomax Builders Inc. respects your privacy and is committed to protecting your personal information. This Privacy Policy describes how we collect, use, disclose, and protect information when you visit <Link href="/">www.lomaxbuilders.com</Link>, communicate with us, or use our services.</p>
      <h2>Information We Collect</h2>
      <p>We may collect personal information that you voluntarily provide to us, including:</p>
      <ul>
        <li>First and last name</li>
        <li>Email address</li>
        <li>Phone number</li>
        <li>Mailing or property address</li>
        <li>Construction project details and preferences</li>
        <li>Information submitted through website contact forms</li>
        <li>Communications with our representatives</li>
      </ul>
      <p>We may also collect certain technical information, such as your IP address, browser type, device information, and website usage data.</p>
      <h2>How We Use Your Information</h2>
      <p>Lomax Builders Inc. may use your information to:</p>
      <ul>
        <li>Respond to inquiries and requests for information.</li>
        <li>Provide information about luxury custom homes, construction services, products, and pricing.</li>
        <li>Schedule consultations and appointments.</li>
        <li>Provide project updates and customer support.</li>
        <li>Communicate with you by phone, email, or text message, subject to applicable consent requirements.</li>
        <li>Improve our website and customer experience.</li>
        <li>Comply with applicable legal and regulatory requirements.</li>
      </ul>
      <h2>SMS/Text Messaging Privacy Policy</h2>
      <p>Lomax Builders Inc. sends text message updates and responses to current and prospective luxury home customers regarding pricing, products, construction services, appointments, and project updates related to services offered at <Link href="/">www.lomaxbuilders.com</Link>.</p>
      <p>By opting into our text messaging service, you consent to receive text messages from Lomax Builders Inc. for the purposes disclosed at the time of opt-in.</p>
      <ul>
        <li>Message frequency may vary.</li>
        <li>Message and data rates may apply.</li>
        <li>You may opt out at any time by replying STOP.</li>
        <li>For assistance, reply HELP or contact us through our website.</li>
        <li>Consent to receive text messages is not a condition of purchase.</li>
      </ul>
      <p>Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.</p>
      <p>We respect your privacy and use the information you provide to send and respond to your mobile messages. We may share information with messaging platform providers, telecommunications carriers, and other service providers solely as necessary to facilitate and deliver text messages.</p>
      <p>Text messaging originator opt-in data and consent will not be shared with any third parties or affiliates for their own purposes. Such information may only be shared with service providers necessary to facilitate our text messaging services or as required by law.</p>
      <p>We may disclose information when necessary to satisfy legal, regulatory, or governmental requests, prevent fraud, avoid liability, or protect our rights, property, and safety.</p>
      <p>These SMS privacy provisions apply specifically to our text messaging service and take precedence over any conflicting general information-sharing provisions in this Privacy Policy.</p>
      <h2>Information Sharing</h2>
      <p>We do not sell or rent your personal information.</p>
      <p>We may share information with trusted service providers and business partners when necessary to provide requested services, fulfill contractual obligations, operate our website, or comply with applicable laws.</p>
      <p>All information-sharing practices remain subject to the restrictions outlined in our SMS/Text Messaging Privacy Policy.</p>
      <h2>Cookies and Similar Technologies</h2>
      <p>Our website may use cookies and similar technologies to improve functionality, analyze website traffic, and enhance the user experience.</p>
      <p>You may manage or disable cookies through your browser settings. However, disabling certain cookies may affect website functionality.</p>
      <h2>Information Security</h2>
      <p>We implement reasonable administrative, technical, and physical safeguards designed to protect your personal information against unauthorized access, disclosure, alteration, or destruction.</p>
      <p>However, no method of electronic transmission or storage is completely secure.</p>
      <h2>Information Retention</h2>
      <p>We retain personal information only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy, provide our services, resolve disputes, and comply with applicable legal obligations.</p>
      <h2>Your Privacy Rights</h2>
      <p>Depending on your state of residence and applicable laws, you may have the right to:</p>
      <ul>
        <li>Request access to your personal information.</li>
        <li>Request correction of inaccurate personal information.</li>
        <li>Request deletion of your personal information.</li>
        <li>Withdraw consent to certain communications.</li>
        <li>Exercise other applicable privacy rights.</li>
      </ul>
      <p>You may submit a privacy-related request by contacting us through our website.</p>
      <h2>Third-Party Websites</h2>
      <p>Our website may contain links to third-party websites. Lomax Builders Inc. is not responsible for the privacy practices or content of those websites.</p>
      <h2>Changes to This Privacy Policy</h2>
      <p>We reserve the right to update this Privacy Policy periodically. Any changes will be published on this page with an updated effective date.</p>
      <h2>Contact Us</h2>
      <p>If you have questions regarding this Privacy Policy, our text messaging services, or the handling of your personal information, please contact us:</p>
      <p>Lomax Builders Inc.</p>
      <p>Website: <Link href="/">https://www.lomaxbuilders.com</Link></p>
      <p>Privacy Policy: <Link href="/privacy-policy">https://www.lomaxbuilders.com/privacy-policy</Link></p>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../components/legal-page";

export const metadata: Metadata = {
  title: "Terms and Conditions | Lomax Builders",
  description: "Terms and Conditions for the Lomax Builders Inc. website and text messaging services.",
};

export default function Page() {
  return (
    <LegalPage title="Terms and Conditions">
      <p>These Terms and Conditions govern your use of <Link href="/">www.lomaxbuilders.com</Link> and the text messaging services provided by Lomax Builders Inc. By using our website or opting into our text messaging service, you agree to the applicable terms outlined below.</p>
      <h2>Website Information</h2>
      <p>The Lomax Builders Inc. website provides information about luxury custom homes, construction services, products, pricing, and related services.</p>
      <p>All information provided on our website is for general informational purposes. Pricing, product availability, specifications, and services are subject to change without notice. Information presented on our website does not constitute a binding construction agreement or contractual offer.</p>
      <h2>Text Messaging Services</h2>
      <p>Lomax Builders Inc. sends text message updates and responses to current and prospective luxury home customers regarding pricing, products, construction services, appointments, inquiries, and project updates related to services offered at <Link href="/">www.lomaxbuilders.com</Link>.</p>
      <p>When you opt into our text messaging service, we may send you a message to confirm your enrollment.</p>
      <p>By opting into our text messaging service, you acknowledge and agree to the following:</p>
      <ul>
        <li>Message frequency varies.</li>
        <li>Message and data rates may apply.</li>
        <li>Text HELP for assistance.</li>
        <li>Text STOP to cancel.</li>
        <li>Consent to receive text messages is not a condition of purchase.</li>
      </ul>
      <h2>Canceling Text Messages</h2>
      <p>You can cancel our text messaging service at any time by replying STOP to the phone number from which you receive our text messages.</p>
      <p>After you send the message STOP, we will send you a confirmation message indicating that you have been unsubscribed. Following this confirmation, you will no longer receive text messages through the service unless you opt in again.</p>
      <p>If you wish to rejoin our text messaging service, you may sign up again using the original opt-in process.</p>
      <h2>Help and Assistance</h2>
      <p>If you need assistance or forget which keywords are supported, simply reply HELP to the phone number from which you receive our text messages.</p>
      <p>After you send the message HELP, we will respond with information on how to use our text messaging service, obtain assistance, and unsubscribe.</p>
      <p>You may also contact Lomax Builders Inc. through our website at <Link href="/">https://www.lomaxbuilders.com</Link>.</p>
      <h2>Message Frequency and Rates</h2>
      <p>Message frequency varies depending on your inquiries, communication preferences, appointments, and ongoing construction projects.</p>
      <p>Message and data rates may apply to messages sent to you from us and to messages you send to us. If you have questions about your text messaging or data plan, please contact your wireless service provider.</p>
      <h2>Wireless Carriers</h2>
      <p>Our text messaging service is supported by participating wireless carriers, including AT&amp;T, Verizon Wireless, Sprint, T-Mobile, U.S. Cellular, Boost Mobile, MetroPCS, Virgin Mobile, Alaska Communications Systems (ACS), Appalachian Wireless (EKN), Bluegrass Cellular, Cellular One of East Central, IL (ECIT), Cellular One of Northeast Pennsylvania, Cricket, Coral Wireless (Mobi PCS), COX, Cross, Element Mobile (Flat Wireless), Epic Touch (Elkhart Telephone), GCI, Golden State, Hawkeye (Chat Mobility), Hawkeye (NW Missouri), Illinois Valley Cellular, Inland Cellular, iWireless (Iowa Wireless), Keystone Wireless (Immix Wireless/PC Man), Mosaic (Consolidated or CTC Telecom), Nex-Tech Wireless, NTelos, Panhandle Communications, Pioneer, Plateau (Texas RSA 3 Ltd), Revol, RINA, Simmetry (TMP Corporation), Thumb Cellular, Union Wireless, United Wireless, Viaero Wireless, and West Central (WCC or 5 Star Wireless), subject to current carrier availability.</p>
      <p>Carriers are not liable for delayed or undelivered messages.</p>
      <h2>Privacy</h2>
      <p>Lomax Builders Inc. respects your privacy and is committed to protecting your personal information.</p>
      <p>Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with third parties or affiliates for their own marketing or promotional purposes.</p>
      <p>For additional information about how we collect, use, and protect your personal information, please review our Privacy Policy:</p>
      <p><Link href="/privacy-policy">https://www.lomaxbuilders.com/privacy-policy</Link></p>
      <h2>Intellectual Property</h2>
      <p>Unless otherwise indicated, the content displayed on our website, including text, graphics, photographs, logos, designs, and other materials, is owned by or licensed to Lomax Builders Inc. and is protected by applicable intellectual property laws.</p>
      <p>Unauthorized reproduction, distribution, or commercial use of these materials is prohibited without prior written permission from Lomax Builders Inc.</p>
      <h2>Limitation of Liability</h2>
      <p>To the extent permitted by applicable law, Lomax Builders Inc. is not responsible for losses or damages resulting from the use of our website, interruptions in service, technical errors, or delayed or undelivered text messages.</p>
      <p>Nothing in these Terms and Conditions limits any rights or protections that cannot lawfully be excluded under applicable law.</p>
      <h2>Changes to These Terms</h2>
      <p>Lomax Builders Inc. reserves the right to update or modify these Terms and Conditions from time to time. Any changes will be published on this page with an updated effective date.</p>
      <h2>Governing Law</h2>
      <p>These Terms and Conditions shall be governed by the applicable laws of the State of California and the United States.</p>
      <h2>Contact Us</h2>
      <p>If you have questions regarding these Terms and Conditions or our text messaging services, please contact us:</p>
      <p>Lomax Builders Inc.</p>
      <p>Website: <Link href="/">https://www.lomaxbuilders.com</Link></p>
      <p>Terms and Conditions: <Link href="/terms">https://www.lomaxbuilders.com/terms</Link></p>
      <p>Privacy Policy: <Link href="/privacy-policy">https://www.lomaxbuilders.com/privacy-policy</Link></p>
    </LegalPage>
  );
}

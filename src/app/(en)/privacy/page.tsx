import {PageData} from "@/components/guide/shared";
import { meta } from "@/lib/guide/metadata";

export const metadata = meta(
  "en",
  "/privacy",
  "Privacy policy",
  "How La Condesa uses information from readers, newsletter subscriptions and business requests, and how to contact us about your data.",
);

export default function PrivacyPage() {
  return (
    <section className="pt-28 pb-20 sm:pt-36 sm:pb-24">
      <PageData path="/privacy" name="Privacy Policy"/>
      <div className="mx-auto max-w-[720px] px-6">
        <h1 className="font-heading text-4xl text-foreground sm:text-5xl">
          Privacy Policy
        </h1>
        <div className="mt-10 prose-condesa">
          <p>
            La Condesa Weekly (&quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;) respects your privacy and is committed to
            protecting the personal information you share with us through our
            website and newsletter.
          </p>
          <h2>Information We Collect</h2>
          <p>
            We collect your email address when you subscribe to our newsletter.
            We may also collect basic analytics data about how you interact with
            our website and emails, including open rates and click-through
            rates.
          </p>
          <h2>How We Use Your Information</h2>
          <p>
            Your newsletter email address is used to send you our weekly
            newsletter and occasional updates about La Condesa Weekly. We do not
            sell, rent, or share your personal information with third parties
            for marketing purposes.
          </p>
          <h2>Business requests and contact</h2>
          <p>
            We use the contact details, business information and messages you
            send to review your request and respond. Our team can access
            inquiries in a private inbox in Sanity. Sending a request does not
            sign you up for the newsletter. We may use business details you
            submit for publication in our directory or editorial coverage.
          </p>
          <p lang="es">
            Usamos tus datos de contacto, la información de tu negocio y tu
            mensaje para revisar tu solicitud y responderte. El equipo accede a
            las solicitudes en una bandeja privada en Sanity. Enviar una
            solicitud no te suscribe al boletín. Podemos publicar los datos del
            negocio que nos envíes para el directorio o la cobertura editorial.
          </p>
          <h2>Saved places and analytics</h2>
          <p>
            Bookmarks and your analytics preference are saved in your browser on
            this device. Remove a bookmark by selecting it again. You can turn
            visitor analytics on or off in the footer.
          </p>
          <h2>Unsubscribe</h2>
          <p>
            You can unsubscribe from our newsletter at any time by clicking the
            unsubscribe link at the bottom of any email we send.
          </p>
          <h2>Contact</h2>
          <p>
            If you have questions about this privacy policy, please use our{" "}
            <a href="/contact">contact form</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Contact Us
          </h2>

          <p className="mt-4 text-gray-600">
            We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          <div className="bg-gray-50 p-8 rounded-2xl shadow text-center">
            <Mail
              size={40}
              className="mx-auto text-blue-600"
            />

            <h3 className="mt-4 font-semibold">
              Email
            </h3>

            <p className="mt-2 text-gray-600">
              contact@nayepankh.org
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow text-center">
            <Phone
              size={40}
              className="mx-auto text-blue-600"
            />

            <h3 className="mt-4 font-semibold">
              Phone
            </h3>

            <p className="mt-2 text-gray-600">
              +91 XXXXX XXXXX
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl shadow text-center">
            <MapPin
              size={40}
              className="mx-auto text-blue-600"
            />

            <h3 className="mt-4 font-semibold">
              Location
            </h3>

            <p className="mt-2 text-gray-600">
              India
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
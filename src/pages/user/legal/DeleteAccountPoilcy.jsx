import React from "react";
import ContactUs from "./ContactUs";

export default function DeleteAccountPolicy() {
  return (
    <div className="max-w-7xl mx-auto mt-8  px-6  text-gray-900 font-poppins leading-relaxed">
      {/* Header */}
      <div className="text-center mb-12 border-b   pb-8">
  <h1
    className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-darkBlue mb-4  tracking-tight " >
    Delete Account Policy
  </h1>

  <p className="text-sm text-gray-600 mb-4">
    Effective Date: 11 Aug 2025 • Last Updated: 11 Aug 2025
  </p>

  <p className="max-w-5xl mx-auto text-gray-700 leading-relaxed">
    At <span className="font-semibold text-darkBlue">Plotting Wala</span>, we value your privacy and
    give you full control over your account data. This page explains how
    users can request account deletion, what happens after deletion, and
    how we handle your data.
  </p>
</div>


      {/* Wrapper for all sections */}
      <div className="space-y-10">
        

        {/* 1. How to Request Account Deletion */}
        <section
          className="
            bg-gray-50 
            rounded-lg 
            p-6 
            shadow-sm 
            border 
            transition-all 
            duration-300 
            hover:shadow-xl 
            hover:scale-[1.01]
          "
        >
          <h2 className="text-2xl font-bold mb-3 text-blue-800">
            1. How to Request Account Deletion
          </h2>
          <p className="mb-3">
            Currently, our app does not provide an in-app option to delete your
            account directly. To request deletion of your account and all
            associated data, please contact our support team using one of the
            following methods:
          </p>
          <ul className="list-none space-y-1 mb-3">
            <li>📧 Email: <span className="font-semibold">support@plottingwala.com</span></li>
            <li>📞 Phone: <span className="font-semibold">+91 9876543210</span></li>
          </ul>
          <p>
            Once we receive your request, our support team will verify your
            identity and process your deletion request within{" "}
            <span className="font-semibold">7–10 business days</span>.
          </p>
        </section>

        {/* 2. Verification Process */}
        <section
          className="
            bg-gray-50 
            rounded-lg 
            p-6 
            shadow-sm 
            border 
            transition-all 
            duration-300 
            hover:shadow-xl 
            hover:scale-[1.01]
          "
        >
          <h2 className="text-2xl font-bold mb-3 text-blue-800">
            2. Verification Process
          </h2>
          <p>
            For security reasons, we may ask for information such as your
            registered mobile number or email ID to confirm your identity before
            deleting your account. This ensures your data is protected from
            unauthorized deletion requests.
          </p>
        </section>

        {/* 3. What Happens After Deletion */}
        <section
          className="
            bg-gray-50 
            rounded-lg 
            p-6 
            shadow-sm 
            border 
            transition-all 
            duration-300 
            hover:shadow-xl 
            hover:scale-[1.01]
          "
        >
          <h2 className="text-2xl font-bold mb-3 text-blue-800">
            3. What Happens After Deletion
          </h2>
          <ul className="list-disc pl-6 space-y-2 mb-3">
            <li>Your account and personal data will be permanently deleted from our systems.</li>
            <li>Any active property listings or transaction history linked to your account will also be removed.</li>
            <li>You will lose access to your saved listings, preferences, and messages.</li>
          </ul>
          <p>
            Some records may be retained as required by law (e.g., payment
            receipts or fraud prevention).
          </p>
        </section>

        {/* 4. Data Retention Policy */}
        <section
          className="
            bg-gray-50 
            rounded-lg 
            p-6 
            shadow-sm 
            border 
            transition-all 
            duration-300 
            hover:shadow-xl 
            hover:scale-[1.01]
          "
        >
          <h2 className="text-2xl font-bold mb-3 text-blue-800">
            4. Data Retention Policy
          </h2>
          <p>
            We retain minimal data necessary to comply with legal, accounting,
            and fraud-prevention obligations. Such retained data will not be
            used for marketing or shared with third parties.
          </p>
        </section>

        {/* 5. Reinstating Your Account */}
        <section
          className="
            bg-gray-50 
            rounded-lg 
            p-6 
            shadow-sm 
            border 
            transition-all 
            duration-300 
            hover:shadow-xl 
            hover:scale-[1.01]
          "
        >
          <h2 className="text-2xl font-bold mb-3 text-blue-800">
            5. Reinstating Your Account
          </h2>
          <p>
            Once your account is deleted, it cannot be recovered. If you wish to
            use our services again, you’ll need to create a new account with a
            fresh registration.
          </p>
        </section>

       
         <ContactUs/>
      </div>

    
    </div>
  );
}

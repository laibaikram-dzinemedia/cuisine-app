import {
  InputField,
  TextAreaField,
  PrimaryButton,
  FormTitle,
} from "@/app/components/general/FormElements";
import React from "react";

const TableBooking = ({ title, subtitle }) => {
  return (
    <div className=" bg-[#eaeaea] h-screen">
      <div className="flex items-center justify-center flex-col ">
        <FormTitle
          title="Book A Table"
          subtitle="We consider all the drivers of change gives you the components you need to change to create a truly happens."
        />

        <form className="space-y-6 w-full px-10 py-14 max-w-[750px] mx-auto bg-white rounded-12 shadow-lg my-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Name" placeholder="Enter your name" />
            <InputField
              label="Email"
              type="email"
              required
              placeholder="Enter your email"
            />
          </div>
          <InputField label="Subject" placeholder="Enter subject" />
          <TextAreaField
            label="Message"
            required
            placeholder="Write your message..."
          />

          <PrimaryButton>Send Message</PrimaryButton>
        </form>
      </div>
    </div>
  );
};

export default TableBooking;

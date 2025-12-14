import { useState } from "react";
import {useFormContext, FormProvider} from "../contexts/formdemo";

const inputFormComponent = (props: any) => {
  const formData = useFormContext();
  const buttonDisabled = !formData?.isFormValid();
  const buttonStyles = buttonDisabled 
    ? "disabled:bg-gray-400 disabled:cursor-not-allowed"
    : "bg-blue-500 hover:bg-blue-700";

  return (
  <div>
    <h2>Input Form</h2>
    <form>
      <div className="m-2">
        <label>
          Name:
          <input 
            type="text" 
            name="name"
            value={formData?.name}
            onChange={(event) => {
              formData?.setName(event.target.value);
            }}
            className="border-2" />
        </label>
      </div>
      <div className="m-2">
        <label>
          Email:
          <input 
            value={formData?.email}
            onChange={(event) => {
              formData?.setEmail(event.target.value);
            }}
            type="email" 
            name="email" className="border-2" />
        </label>
      </div>
    </form>
    <button 
      disabled={buttonDisabled}
      onClick={props.nextStep}
      className={` text-white font-bold py-2 px-4 rounded ${buttonStyles}`}>
        Next</button>
  </div>
  );
};

const contactComponent = (props: any) => {
  // const formData = useContext(FormContext);
  const formData = useFormContext();
  return (<div>
    <h2>Contact Information</h2>
    <p>Name: {formData?.name}</p>
    <p>Email: {formData?.email}</p>
  </div>)
};

const summaryCompontn = (props: any) => (<div>summary step</div>);

export default function Demo() {
  const steps = {
    step1: inputFormComponent,
    step2: contactComponent ,
    step3: summaryCompontn,
  }
  const [currentStep, setCurrentStep] = useState<keyof typeof steps>("step1");
  const CurrentComponent = steps[currentStep];

  const goToNextStep = () => {
    if (currentStep === "step1") {
      setCurrentStep("step2");
    } else if (currentStep === "step2") {
      setCurrentStep("step3");
    }
  }

  return (
    <FormProvider>
      <main className="pt-16 p-4 container mx-auto">
        <h1 className="text-3xl font-semibold">Demo</h1>
        <p className="mt-4 leading-7 text-gray-700 dark:text-gray-200">
        This is a basic demo page for the example React Router + Vite app.
      </p>
      <div className="border-2 m-4 p-2">
        step: {currentStep}
        <div>
          <CurrentComponent nextStep={goToNextStep} />
        </div>
      </div>
      <div>
        <div className="flex gap-4 mt-2">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => setCurrentStep("step1")}>Step 1</button>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => setCurrentStep("step2")}>Step 2</button>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={() => setCurrentStep("step3")}>Step 3</button>
        </div>
      </div>
    </main>
    </FormProvider>
  );
}
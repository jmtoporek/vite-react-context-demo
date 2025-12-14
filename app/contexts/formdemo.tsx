import { useState, createContext, useContext } from "react";

export interface FormContextType {
  name: string;
  setName: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  isFormValid: () => boolean;
}

export const useFormContext = () => {
  return useContext(FormContext);
};

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider = ({ children }: { children: React.ReactNode }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isFormValid = () => {
    return name.trim() !== "" && isValidEmail(email);
  }

  const value: FormContextType = {
    name,
    setName,
    email,
    setEmail,
    isFormValid
  };

  return (
    <FormContext.Provider value={value}>
      {children}
    </FormContext.Provider>
  );
};

/*
const ThemeContext = createContext(null); // Default value can be anything

// 2. Create a custom hook to easily consume the context value
export const useTheme = () => {
  return useContext(ThemeContext);
};

// 3. Create the Provider component which manages the state
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); // Example state

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // The value prop is crucial; it passes the data down to children
  const value = {
    theme,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
};
*/

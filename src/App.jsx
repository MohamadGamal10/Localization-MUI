// import "./App.css";
import { useTranslation } from "react-i18next";
import Order from "./pages/order";
import { useEffect, useState } from "react";
import { Switch } from "@headlessui/react";

function App() {
  const {  i18n } = useTranslation();
  const [enabled, setEnabled] = useState(false);
  const [language, setLanguage] = useState("");

  useEffect(() => {
    if (enabled) {
      setLanguage("ar");
    } else {
      setLanguage("en");
    }
    i18n.changeLanguage(language);
  }, [i18n, language, enabled]);

  return (
    <>
      <Switch
        checked={enabled}
        onChange={setEnabled}
        className="group relative inline-flex h-8 w-16 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent bg-green-600/10 transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600/30 data-[checked]:bg-red-600/10 "
      >
        <span
          aria-hidden="true"
          className="pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out group-data-[checked]:translate-x-0"
        >
          {language === "ar"
            ? // United States Flag
              "en"
            : // Saudi Arabia Flag
              "ar"}
        </span>
      </Switch>
      
      <Order />
    </>
  );
}

export default App;

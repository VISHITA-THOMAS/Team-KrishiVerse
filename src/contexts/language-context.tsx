'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ml';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, section?: string) => string;
}

const translations: { [key: string]: { [lang: string]: any } } = {
    login: {
        en: {
            title: 'Mannova – Growing Together Sustainably',
            description: 'Login using your phone number and OTP.',
            phoneLabel: 'Phone Number',
            phonePlaceholder: 'Enter your 10-digit phone number',
            sendOtp: 'Send OTP',
            otpLabel: 'Enter OTP',
            otpPlaceholder: 'Enter 4-digit OTP',
            aadhaarLabel: 'Aadhaar / Kisan ID (Optional)',
            aadhaarPlaceholder: 'Enter your ID number',
            consentLabel: 'I agree that Mannova will use my data only for farming benefits and government schemes.',
            login: 'Login',
            biometric: 'Login with Fingerprint',
            voiceInstruction: 'Please enter your phone number.',
            invalidPhone: "Invalid Phone Number",
            invalidPhoneDesc: "Please enter a valid 10-digit number.",
            otpSent: "OTP Sent",
            otpSentDesc: "An OTP has been sent to {phone}.",
            consentRequired: "Consent Required",
            consentRequiredDesc: "Please agree to the terms to continue.",
            invalidOtp: "Invalid OTP",
            invalidOtpDesc: "Please enter the 4-digit OTP.",
            consentBiometric: "Please agree to the terms to use biometric login.",
            biometricLogin: "Biometric Login",
            biometricLoginDesc: "Please use your fingerprint or face to log in.",
            loginSuccess: "Login Successful"
        },
        ml: {
            title: 'മന്നോവ – ഒരുമിച്ച് സുസ്ഥിരമായി വളരാം',
            description: 'നിങ്ങളുടെ ഫോൺ നമ്പറും OTP-യും ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക.',
            phoneLabel: 'ഫോൺ നമ്പർ',
            phonePlaceholder: 'നിങ്ങളുടെ 10 അക്ക ഫോൺ നമ്പർ നൽകുക',
            sendOtp: 'OTP അയയ്‌ക്കുക',
            otpLabel: 'OTP നൽകുക',
            otpPlaceholder: '4 അക്ക OTP നൽകുക',
            aadhaarLabel: 'ആധാർ / കിസാൻ ഐഡി (ഓപ്ഷണൽ)',
            aadhaarPlaceholder: 'നിങ്ങളുടെ ഐഡി നമ്പർ നൽകുക',
            consentLabel: 'കർഷകർക്കുള്ള ആനുകൂല്യങ്ങൾക്കും സർക്കാർ പദ്ധതികൾക്കും വേണ്ടി മാത്രം മന്നോവ എന്റെ ഡാറ്റ ഉപയോഗിക്കുമെന്ന് ഞാൻ സമ്മതിക്കുന്നു.',
            login: 'ലോഗിൻ ചെയ്യുക',
            biometric: 'വിരലടയാളം ഉപയോഗിച്ച് ലോഗിൻ ചെയ്യുക',
            voiceInstruction: 'ദയവായി നിങ്ങളുടെ ഫോൺ നമ്പർ നൽകുക.',
            invalidPhone: "തെറ്റായ ഫോൺ നമ്പർ",
            invalidPhoneDesc: "ദയവായി 10 അക്ക നമ്പർ നൽകുക.",
            otpSent: "OTP അയച്ചു",
            otpSentDesc: "{phone} എന്ന നമ്പറിലേക്ക് ഒരു OTP അയച്ചിട്ടുണ്ട്.",
            consentRequired: "സമ്മതം ആവശ്യമാണ്",
            consentRequiredDesc: "തുടരാൻ ദയവായി നിബന്ധനകൾ അംഗീകരിക്കുക.",
            invalidOtp: "തെറ്റായ ഒ.ടി.പി",
            invalidOtpDesc: "ദയവായി 4 അക്ക OTP നൽകുക.",
            consentBiometric: "ബയോമെട്രിക് ലോഗിൻ ഉപയോഗിക്കുന്നതിന് ദയവായി നിബന്ധനകൾ അംഗീകരിക്കുക.",
            biometricLogin: "ബയോമെട്രിക് ലോഗിൻ",
            biometricLoginDesc: "ലോഗിൻ ചെയ്യാൻ നിങ്ങളുടെ വിരലടയാളം അല്ലെങ്കിൽ മുഖം ഉപയോഗിക്കുക.",
            loginSuccess: "ലോഗിൻ വിജയിച്ചു"
        }
    },
    dashboard: {
        en: {
            totalPoints: "Total Points",
            thisMonth: "+{points} this month",
            badgesEarned: "Badges Earned",
            more: "+{count} more",
            leaderboardRank: "Leaderboard Rank",
            topPercent: "Top {percent}% in your district",
            activeChallenge: "Active Challenge",
            todaysTasks: "Today's Tasks",
            crop: "Crop",
            selectCrop: "Select a crop",
            noTasks: "No tasks for the selected crop today."
        },
        ml: {
            totalPoints: "ആകെ പോയിന്റുകൾ",
            thisMonth: "+{points} ഈ മാസം",
            badgesEarned: "നേടിയ ബാഡ്ജുകൾ",
            more: "+{count} കൂടുതൽ",
            leaderboardRank: "ലീഡർബോർഡ് റാങ്ക്",
            topPercent: "നിങ്ങളുടെ ജില്ലയിൽ മികച്ച {percent}%",
            activeChallenge: "സജീവമായ ചലഞ്ച്",
            todaysTasks: "ഇന്നത്തെ ടാസ്ക്കുകൾ",
            crop: "വിള",
            selectCrop: "ഒരു വിള തിരഞ്ഞെടുക്കുക",
            noTasks: "തിരഞ്ഞെടുത്ത വിളയ്ക്ക് ഇന്ന് ടാസ്‌ക്കുകളൊന്നുമില്ല."
        }
    },
    tasks: {
        en: {
            'Check Soil Moisture': 'Check Soil Moisture',
            'Ensure soil is moist but not waterlogged.': 'Ensure soil is moist but not waterlogged.',
            'Apply Organic Fertilizer': 'Apply Organic Fertilizer',
            'Use compost or manure to enrich the soil.': 'Use compost or manure to enrich the soil.',
            'Scout for Pests': 'Scout for Pests',
            'Look for common pests like stem borers.': 'Look for common pests like stem borers.',
            'Repair Irrigation Drip Lines': 'Repair Irrigation Drip Lines',
            'Check for leaks and clogs to conserve water.': 'Check for leaks and clogs to conserve water.',
            'Add Mulch Layer': 'Add Mulch Layer',
            'Apply a layer of straw or leaves to retain moisture.': 'Apply a layer of straw or leaves to retain moisture.',
            'Prune Lower Leaves': 'Prune Lower Leaves',
            'Improve air circulation to prevent fungal diseases.': 'Improve air circulation to prevent fungal diseases.',
            'Prepare Land for Planting': 'Prepare Land for Planting',
            'Plow and level the field for the upcoming season.': 'Plow and level the field for the upcoming season.',
            'Test Soil pH': 'Test Soil pH',
            'Check if the soil pH is optimal for wheat growth (6.0-7.0).': 'Check if the soil pH is optimal for wheat growth (6.0-7.0).',
        },
        ml: {
            'Check Soil Moisture': 'മണ്ണിലെ ഈർപ്പം പരിശോധിക്കുക',
            'Ensure soil is moist but not waterlogged.': 'മണ്ണ് ഈർപ്പമുള്ളതാണെന്നും എന്നാൽ വെള്ളം കെട്ടിനിൽക്കുന്നില്ലെന്നും ഉറപ്പാക്കുക.',
            'Apply Organic Fertilizer': 'ജൈവവളം പ്രയോഗിക്കുക',
            'Use compost or manure to enrich the soil.': ' മണ്ണിനെ സമ്പുഷ്ടമാക്കാൻ കമ്പോസ്റ്റോ ചാണകമോ ഉപയോഗിക്കുക.',
            'Scout for Pests': 'കീടങ്ങളെ കണ്ടെത്തുക',
            'Look for common pests like stem borers.': 'തണ്ടുതുരപ്പൻ പോലുള്ള സാധാരണ കീടങ്ങളെ കണ്ടെത്തുക.',
            'Repair Irrigation Drip Lines': 'ഡ്രിപ്പ് ലൈനുകൾ നന്നാക്കുക',
            'Check for leaks and clogs to conserve water.': 'വെള്ളം സംരക്ഷിക്കാൻ ചോർച്ചകളും തടസ്സങ്ങളും പരിശോധിക്കുക.',
            'Add Mulch Layer': 'പുതയിടുക',
            'Apply a layer of straw or leaves to retain moisture.': 'ഈർപ്പം നിലനിർത്താൻ വൈക്കോലിന്റെയോ ഇലകളുടെയോ ഒരു പാളി പ്രയോഗിക്കുക.',
            'Prune Lower Leaves': 'താഴത്തെ ഇലകൾ മുറിക്കുക',
            'Improve air circulation to prevent fungal diseases.': 'ഫംഗസ് രോഗങ്ങൾ തടയാൻ വായുസഞ്ചാരം മെച്ചപ്പെടുത്തുക.',
            'Prepare Land for Planting': 'നടീലിനായി നിലമൊരുക്കുക',
            'Plow and level the field for the upcoming season.': 'വരുന്ന സീസണിനായി വയൽ ഉഴുതു നിരപ്പാക്കുക.',
            'Test Soil pH': 'മണ്ണിന്റെ പി.എച്ച് പരിശോധിക്കുക',
            'Check if the soil pH is optimal for wheat growth (6.0-7.0).': 'ഗോതമ്പ് വളർച്ചയ്ക്ക് മണ്ണിന്റെ പിഎച്ച് അനുയോജ്യമാണോയെന്ന് പരിശോധിക്കുക (6.0-7.0).',
        }
    },
    common: {
        en: {
            navDashboard: 'Dashboard',
            navDocVerification: 'Doc Verification',
            navCommunity: 'Community',
            navBlog: 'Blog',
            navAbout: 'About Us',
            navContact: 'Contact',
            navSettings: 'Settings',
            headerProfile: 'Profile',
            headerSettings: 'Settings',
            headerLogout: 'Logout',
            sidebarTipTitle: 'Sustainable Tip',
            sidebarLearnMore: 'Learn More',
            sidebarTipError: 'Could not load a tip right now. Please try again later.'
        },
        ml: {
            navDashboard: 'ഡാഷ്ബോർഡ്',
            navDocVerification: 'രേഖ പരിശോധന',
            navCommunity: 'ചർച്ചാവേദി',
            navBlog: 'ബ്ലോഗ്',
            navAbout: 'ഞങ്ങളെക്കുറിച്ച്',
            navContact: 'ബന്ധപ്പെടുക',
            navSettings: 'ക്രമീകരണങ്ങൾ',
            headerProfile: 'പ്രൊഫൈൽ',
            headerSettings: 'ക്രമീകരണങ്ങൾ',
            headerLogout: 'ലോഗ്ഔട്ട്',
            sidebarTipTitle: 'സുസ്ഥിരമായ സൂചന',
            sidebarLearnMore: 'കൂടുതലറിയുക',
            sidebarTipError: 'ഇപ്പോൾ ഒരു സൂചന ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല. ദയവായി പിന്നീട് ശ്രമിക്കുക.'
        }
    },
    profile: {
        en: {
            profileFarmerId: "Farmer ID",
            profileJoined: "Joined on",
            profileGamificationStats: "Gamification Stats",
            profileLevel: "Level",
            profilePointsToNextLevel: "points to next level"
        },
        ml: {
            profileFarmerId: "കർഷക ഐഡി",
            profileJoined: "ചേർന്ന തീയതി",
            profileGamificationStats: "ഗെയിമിഫിക്കേഷൻ സ്ഥിതിവിവരക്കണക്കുകൾ",
            profileLevel: "ലെവൽ",
            profilePointsToNextLevel: "അടുത്ത ലെവലിലേക്ക് പോയിന്റുകൾ"
        }
    },
    badges: {
        en: {
            'Eco-Warrior': 'Eco-Warrior',
            'Completed 10 soil health tasks': 'Completed 10 soil health tasks',
            'Water-Saver': 'Water-Saver',
            'Completed 5 water management tasks': 'Completed 5 water management tasks'
        },
        ml: {
            'Eco-Warrior': 'പരിസ്ഥിതി യോദ്ധാവ്',
            'Completed 10 soil health tasks': '10 മണ്ണ് ആരോഗ്യ ടാസ്ക്കുകൾ പൂർത്തിയാക്കി',
            'Water-Saver': 'ജലസംരക്ഷകൻ',
            'Completed 5 water management tasks': '5 ജലപരിപാലന ടാസ്ക്കുകൾ പൂർത്തിയാക്കി'
        }
    },
    docVerification: {
        en: {
            landDocument: "Land Document",
            aadhaarCard: "Aadhaar Card",
            landDocVerificationTitle: "Land Document Verification",
            landDocVerificationDesc: "Upload a photo of your land ownership document. Our AI will analyze it for authenticity.",
            readPageContent: "Read page content",
            landDocPhoto: "Document Photo",
            landDocPreviewAlt: "Document preview",
            verifyDocument: "Verify Document",
            aiAnalyzing: "AI is analyzing your document, please wait...",
            verificationResult: "Verification Result",
            authentic: "Authentic",
            notAuthentic: "Not Authentic",
            confidenceScore: "Confidence Score",
            aiReasoning: "AI's Reasoning",
            noFileSelectedTitle: "No file selected",
            noLandDocFileSelectedDesc: "Please select a document image to verify.",
            verificationFailedTitle: "Verification Failed",
            verificationFailedDesc: "An error occurred during document verification.",
            aadhaarVerificationTitle: "Aadhaar Card Verification",
            aadhaarVerificationDesc: "Upload a photo of your Aadhaar card. Our AI will analyze it for authenticity and extract key information.",
            aadhaarPhoto: "Aadhaar Photo",
            aadhaarPreviewAlt: "Aadhaar preview",
            noAadhaarFileSelectedDesc: "Please select an Aadhaar image to verify.",
            extractedInfo: "Extracted Information",
            name: "Name",
            aadhaarNumber: "Aadhaar Number",
            dob: "Date of Birth",
            gender: "Gender"
        },
        ml: {
            landDocument: "ഭൂരേഖ",
            aadhaarCard: "ആധാർ കാർഡ്",
            landDocVerificationTitle: "ഭൂരേഖ പരിശോധന",
            landDocVerificationDesc: "നിങ്ങളുടെ ഭൂരേഖയുടെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക. ഞങ്ങളുടെ AI അതിന്റെ ആധികാരികത വിശകലനം ചെയ്യും.",
            readPageContent: "പേജിലെ ഉള്ളടക്കം വായിക്കുക",
            landDocPhoto: "രേഖയുടെ ഫോട്ടോ",
            landDocPreviewAlt: "രേഖയുടെ പ്രിവ്യൂ",
            verifyDocument: "രേഖ പരിശോധിക്കുക",
aiAnalyzing: "AI നിങ്ങളുടെ പ്രമാണം വിശകലനം ചെയ്യുന്നു, ദയവായി കാത്തിരിക്കുക...",
            verificationResult: "പരിശോധനാ ഫലം",
            authentic: "ആധികാരികമാണ്",
            notAuthentic: "ആധികാരികമല്ല",
            confidenceScore: "ആത്മവിശ്വാസ സ്കോർ",
            aiReasoning: "AI-യുടെ കാരണം",
            noFileSelectedTitle: "ഫയൽ തിരഞ്ഞെടുത്തിട്ടില്ല",
            noLandDocFileSelectedDesc: "പരിശോധിക്കാൻ ഒരു ഭൂരേഖയുടെ ചിത്രം തിരഞ്ഞെടുക്കുക.",
            verificationFailedTitle: "പരിശോധന പരാജയപ്പെട്ടു",
            verificationFailedDesc: "രേഖ പരിശോധിക്കുന്നതിൽ ഒരു പിശക് സംഭവിച്ചു.",
            aadhaarVerificationTitle: "ആധാർ കാർഡ് പരിശോധന",
            aadhaarVerificationDesc: "നിങ്ങളുടെ ആധാർ കാർഡിന്റെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക. ഞങ്ങളുടെ AI അതിന്റെ ആധികാരികത വിശകലനം ചെയ്യുകയും പ്രധാന വിവരങ്ങൾ എടുക്കുകയും ചെയ്യും.",
            aadhaarPhoto: "ആധാർ ഫോട്ടോ",
            aadhaarPreviewAlt: "ആധാർ പ്രിവ്യൂ",
            noAadhaarFileSelectedDesc: "പരിശോധിക്കാൻ ഒരു ആധാർ ചിത്രം തിരഞ്ഞെടുക്കുക.",
            extractedInfo: "എടുത്ത വിവരങ്ങൾ",
            name: "പേര്",
            aadhaarNumber: "ആധാർ നമ്പർ",
            dob: "ജനന തീയതി",
            gender: "ലിംഗം"
        }
    }
};


const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string, section: string = 'login') => {
    return translations[section]?.[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

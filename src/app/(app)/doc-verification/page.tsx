'use client';

import AadhaarVerificationForm from "@/components/aadhaar-verification-form";
import DocVerificationForm from "@/components/doc-verification-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/language-context";

export default function DocVerificationPage() {
  const { t } = useLanguage();

  return (
    <Tabs defaultValue="land-doc" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="land-doc">{t('landDocument', 'docVerification')}</TabsTrigger>
        <TabsTrigger value="aadhaar">{t('aadhaarCard', 'docVerification')}</TabsTrigger>
      </TabsList>
      <TabsContent value="land-doc">
        <DocVerificationForm />
      </TabsContent>
      <TabsContent value="aadhaar">
        <AadhaarVerificationForm />
      </TabsContent>
    </Tabs>
  );
}

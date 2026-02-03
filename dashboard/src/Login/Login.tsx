import React, { useCallback, useRef } from 'react';
import dxForm from 'devextreme/ui/form'; // Corrected import for type
import Form, { SimpleItem, Label, ButtonItem, RequiredRule, EmailRule } from 'devextreme-react/form';
import 'devextreme/dist/css/dx.light.css';

interface LoginProps {
  onLogin?: (email: string) => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const formRef = useRef<dxForm>(null);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();

    const formInstance = formRef.current?.instance();

    if (formInstance) {
      const formData = formInstance.option('formData');
      console.log("Form Data:", formData);

      if (onLogin) {
        onLogin(formData.email);
      }
    }
  }, [onLogin]);

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Sign In</h2>
      <form onSubmit={handleSubmit}>
        <Form ref={formRef} labelLocation="top">
          <SimpleItem dataField="email" editorType="dxTextBox">
            <Label text="Email Address" />
            <RequiredRule message="Email is required" />
            <EmailRule message="Email is invalid" />
          </SimpleItem>

          <SimpleItem dataField="password" editorType="dxTextBox" editorOptions={{ mode: 'password' }}>
            <Label text="Password" />
            <RequiredRule message="Password is required" />
          </SimpleItem>

          <ButtonItem
            buttonOptions={{
              text: 'Login',
              type: 'default',
              useSubmitBehavior: true,
              width: '100%'
            }}
          />
        </Form>
      </form>
    </div>
  );
};

export default Login;

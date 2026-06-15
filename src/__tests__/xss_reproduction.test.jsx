import React from 'react';
import { mount } from 'enzyme';
import CheckboxInput from '../ui/input/checkbox_input';

describe('CheckboxInput XSS Vulnerability', () => {
  it('should sanitize placeholderHTML to prevent XSS', () => {
    const maliciousHTML = '<img src=x onerror=alert("XSS")>';
    const wrapper = mount(
      <CheckboxInput
        lockId="1"
        name="test"
        placeholderHTML={maliciousHTML}
        isValid={true}
      />
    );

    const span = wrapper.find('span.no-hint');
    const htmlContent = span.prop('dangerouslySetInnerHTML').__html;

    expect(htmlContent).not.toContain('onerror');
  });
});

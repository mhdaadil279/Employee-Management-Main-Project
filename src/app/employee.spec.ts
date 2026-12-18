import { Employee } from './employee';

describe('Employee', () => {
  it('should allow an Employee value', () => {
    const employee = {} as Employee;

    expect(employee).toBeTruthy();
  });
});

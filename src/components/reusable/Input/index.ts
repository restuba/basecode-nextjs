import { Input as BaseInput } from './Input';
import { OTP } from './OTP';
import { Password } from './Password';
import { Search } from './Search';
import { TextArea } from './TextArea';

type InputType = typeof BaseInput & {
  TextArea: typeof TextArea;
  Search: typeof Search;
  Password: typeof Password;
  OTP: typeof OTP;
};

const Input = BaseInput as InputType;
Input.TextArea = TextArea;
Input.Search = Search;
Input.Password = Password;
Input.OTP = OTP;

export { Input, TextArea, Search, Password, OTP };
export default Input;
export type { InputProps, TextAreaProps, SearchProps, PasswordProps, OTPProps, InputSize, InputVariant, InputStatus, CountConfig } from './interface';

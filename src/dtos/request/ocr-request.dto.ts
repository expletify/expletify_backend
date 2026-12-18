import { IsOptional, IsString, IsIn } from 'class-validator';


class OcrRequestDTO {
    @IsOptional()
    @IsString()
    @IsIn(['aadhaar', 'pan', 'voter', 'passport', 'drivinglicense', 'secondarycertificate', 'highersecondarycertificate', 'birthcertificate', 'castecertificate', 'domicilecertificate', 'incomecertificate', 'allotmentletter', 'salaryslip', 'form16', 'form16a', 'itr', 'bankpassbook', 'auto'])
    public documentType?: string = 'auto';

    @IsOptional()
    public documentTypes?: string[];
}

export { OcrRequestDTO };
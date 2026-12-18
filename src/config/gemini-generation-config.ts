import { SchemaType } from "@google/generative-ai";


export const getGeminiModel = (docType: string): string => {
    // specialized model for aadhaar
    if (docType === 'aadhaar') {
        return "gemini-2.5-flash";
    }
    // standard model for everything else
    return "gemini-2.0-flash";
};


export const COMMON_SYSTEM_INSTRUCTION = `
You are an expert document extraction AI. Your task is to extract specific fields from the provided document image.
Return the output in strict JSON format matching the requested schema.
Do not hallucinate data. Only extract what is visible . Strictly Return Data in English.
`;

const getFieldSchema = (type: SchemaType = SchemaType.STRING) => ({
    type,
    nullable: true,
});

export const DOC_SCHEMAS = {
    aadhaar: {
        description: "and STRICTLY provide the taluka and village correspoding to the address pincode.Aadhaar Card Extraction",
        type: SchemaType.OBJECT,
        properties: {
            aadhaarnumber: getFieldSchema(),
            fullname: getFieldSchema(),
            firstname: getFieldSchema(),
            middlename: getFieldSchema(),
            lastname: getFieldSchema(),
            dob: getFieldSchema(),
            yob: getFieldSchema(SchemaType.NUMBER),
            gender: getFieldSchema(),
            fathersname: getFieldSchema(),
            husbandsname: getFieldSchema(),
            address: getFieldSchema(),
            housenumber: getFieldSchema(),
            landmark: getFieldSchema(),
            locality: getFieldSchema(),
            street: getFieldSchema(),
            pincode: getFieldSchema(SchemaType.NUMBER),
            village: getFieldSchema(),
            taluka: getFieldSchema(),
            city: getFieldSchema(),
            state: getFieldSchema(),
            country: getFieldSchema(),
        },
        required: ["aadhaarnumber", "fullname", "firstname", "middlename", "lastname", "dob", "yob", "gender", "address", "housenumber", "landmark", "locality", "street", "pincode", "city", "state", "taluka", "village", "country"],
    },
    pan: {
        description: "PAN Card Extraction",
        type: SchemaType.OBJECT,
        properties: {
            pannumber: getFieldSchema(),
            lastname: getFieldSchema(),
            fathersname: getFieldSchema()
        },
        required: ["pannumber", "lastname", "fathersname"],
    },
    voter: {
        description: "Voter ID Extraction",
        type: SchemaType.OBJECT,
        properties: {
            voterid: getFieldSchema()
        },
        required: ["voterid"],
    },
    secondarycertificate: {
        description: "Secondary Certificate Extraction",
        type: SchemaType.OBJECT,
        properties: {
            rollnumber: getFieldSchema(),
            passingyear: getFieldSchema(SchemaType.NUMBER),
            mothersname: getFieldSchema(),
            board: getFieldSchema(),
            science: getFieldSchema(SchemaType.NUMBER),
            mathematics: getFieldSchema(SchemaType.NUMBER),
            english: getFieldSchema(SchemaType.NUMBER),
            totalmarks: getFieldSchema(SchemaType.NUMBER),
            percentage: getFieldSchema(SchemaType.NUMBER),
            outoff: getFieldSchema(SchemaType.NUMBER)
        },
        required: ["rollnumber", "passingyear", "mothersname", "board", "science", "mathematics", "english", "totalmarks", "percentage", "outoff"],
    },
    highersecondarycertificate: {
        description: "Higher Secondary Certificate Extraction",
        type: SchemaType.OBJECT,
        properties: {
            rollnumber: getFieldSchema(),
            passingyear: getFieldSchema(SchemaType.NUMBER),
            institute: getFieldSchema(),
            board: getFieldSchema(),
            physics: getFieldSchema(SchemaType.NUMBER),
            chemistry: getFieldSchema(SchemaType.NUMBER),
            biology: getFieldSchema(SchemaType.NUMBER),
            mathematics: getFieldSchema(SchemaType.NUMBER),
            english: getFieldSchema(SchemaType.NUMBER),
            computerscience: getFieldSchema(SchemaType.NUMBER),
            electronics: getFieldSchema(SchemaType.NUMBER),
            totalmarks: getFieldSchema(SchemaType.NUMBER),
            percentage: getFieldSchema(SchemaType.NUMBER),
            outoff: getFieldSchema(SchemaType.NUMBER)
        },
        required: ["rollnumber", "firstname", "middlename", "lastname", "fathersname", "mothersname", "fullname", "dob", "science", "mathematics", "english", "computerscience", "electronics", "totalmarks", "percentage", "outoff"],
    },
    passport: {
        description: "Passport Extraction",
        type: SchemaType.OBJECT,
        properties: {
            passportnumber: getFieldSchema(),
            dateOfissue: getFieldSchema(),
            dateOfexpiry: getFieldSchema()
        },
        required: ["passportnumber", "dateOfissue", "dateOfexpiry"],
    },
    drivinglicense: {
        description: "Driving License Extraction",
        type: SchemaType.OBJECT,
        properties: {
            licenseNumber: getFieldSchema(),
            dateOfissue: getFieldSchema(),
            dateOfexpiry: getFieldSchema(),
            vehicleclass: getFieldSchema(),
            bloodgroup: getFieldSchema(),
        },
        required: ["licenseNumber", "dateOfissue", "dateOfexpiry", "vehicleclass", "bloodgroup"],
    },
    birthcertificate: {
        description: "Birth Certificate Extraction",
        type: SchemaType.OBJECT,
        properties: {
            registrationnumber: getFieldSchema(),
            placeofbirth: getFieldSchema()
        },
        required: ["registrationnumber", "placeofbirth"],
    },
    castcertificate: {
        description: "Cast certification Extraction",
        type: SchemaType.OBJECT,
        properties: {
            issueauthority: getFieldSchema(),
            castecertificatenumber: getFieldSchema(SchemaType.NUMBER),
            caste: getFieldSchema(),
        },
        required: ["issueauthority", "castecertificatenumber", "caste"],
    },
    domicilecertificate: {
        description: "Domicile certification Extraction",
        type: SchemaType.OBJECT,
        properties: {
            issueauthority: getFieldSchema(),
            domicilecertificatenumber: getFieldSchema(SchemaType.NUMBER),
        },
        required: ["issueauthority", "domicilecertificatenumber"],
    },
    incomecertificate: {
        description: "Income certification Extraction",
        type: SchemaType.OBJECT,
        properties: {
            issueauthority: getFieldSchema(),
            incomecertificatenumber: getFieldSchema(SchemaType.NUMBER),
            familyannualincome: getFieldSchema(SchemaType.NUMBER),
        },
        required: ["issueauthority", "incomecertificatenumber", "familyannualincome"],
    },
    allotmentletter: {
        description: "Allotment letter Extraction",
        type: SchemaType.OBJECT,
        properties: {
            applicationid: getFieldSchema(SchemaType.NUMBER),
            institutealloted: getFieldSchema(),
            coursealloted: getFieldSchema(),
        },
        required: ["applicationid", "institutealloted", "coursealloted"],
    },
    salaryslip: {
        description: "Salary slip Extraction",
        type: SchemaType.OBJECT,
        properties: {
            employeeid: getFieldSchema(SchemaType.NUMBER),
            epfnumber: getFieldSchema(),
            grosssalary: getFieldSchema(),
            netsalary: getFieldSchema(),
        },
        required: ["employeeid", "epfnumber", "grosssalary"],
    },
    form16: {
        description: "Form16 Extraction",
        type: SchemaType.OBJECT,
        properties: {
            employeeid: getFieldSchema(SchemaType.NUMBER),
            epfnumber: getFieldSchema(),
            grosssalary: getFieldSchema(),
            netsalary: getFieldSchema(),
        },
        required: ["employeeid", "epfnumber", "grosssalary"],
    },
    form16a: {
        description: "Form16a Extraction",
        type: SchemaType.OBJECT,
        properties: {
            tdsamount: getFieldSchema(SchemaType.NUMBER),
            incometype: getFieldSchema(),
        },
        required: ["tdsamount", "incometype"],
    },
    itr: {
        description: "ITR Extraction",
        type: SchemaType.OBJECT,
        properties: {
            taxpaid: getFieldSchema(SchemaType.NUMBER),
        },
        required: ["taxpaid"],
    },
    bankpassbook: {
        description: "Bankpassbook Extraction",
        type: SchemaType.OBJECT,
        properties: {
            accountnumber: getFieldSchema(SchemaType.NUMBER),
            ifsccode: getFieldSchema(),
            bankname: getFieldSchema(),
            branchname: getFieldSchema(),
        },
        required: ["accountnumber", "ifsccode", "bankname", "branchname"],
    },
    loansanctionletter: {
        description: "Loan Sanction Letter Extraction",
        type: SchemaType.OBJECT,
        properties: {
            loantype: getFieldSchema(),
            loannumber: getFieldSchema(),
            bankname: getFieldSchema(),
            accountnumber: getFieldSchema(),
        },
        required: ["loantype", "loannumber", "bankname", "accountnumber"],
    },
    experienceletter: {
        description: "Experience Letter Extraction",
        type: SchemaType.OBJECT,
        properties: {
            organisation: getFieldSchema(),
            designation: getFieldSchema(),
            formdate: getFieldSchema(),
            todate: getFieldSchema(),
        },
        required: ["organisation", "designation", "formdate", "todate"],
    },
    offerletter: {
        description: "Offer Letter Extraction",
        type: SchemaType.OBJECT,
        properties: {
            employeename: getFieldSchema(),
            dateofjoining: getFieldSchema(),
            designation: getFieldSchema(),
            ctc: getFieldSchema(),
        },
        required: ["employeename", "dateofjoining", "designation", "ctc"],
    },
    minoritycertificate: {
        description: "Minority Certificate Extraction",
        type: SchemaType.OBJECT,
        properties: {
            religion: getFieldSchema(),
            certificatenumber: getFieldSchema(),
            issuingauthority: getFieldSchema(),
        },
        required: ["religion", "certificatenumber", "issuingauthority"],
    },
    degreecertificate: {
        description: "Degree Certificate Extraction",
        type: SchemaType.OBJECT,
        properties: {
            university: getFieldSchema(),
            degreename: getFieldSchema(),
            specialisations: getFieldSchema(),
            passingyear: getFieldSchema(),
            cgpa_percentage: getFieldSchema(),
            rollnumber: getFieldSchema(),
        },
        required: ["university", "degreename", "specialisations", "passingyear", "cgpa_percentage", "rollnumber"],
    },
    diplomacertificate: {
        description: "Diploma Certificate Extraction",
        type: SchemaType.OBJECT,
        properties: {
            university: getFieldSchema(),
            degreename: getFieldSchema(),
            specialisations: getFieldSchema(),
            passingyear: getFieldSchema(),
            cgpa_percentage: getFieldSchema(),
            rollnumber: getFieldSchema(),
        },
        required: ["university", "degreename", "specialisations", "passingyear", "cgpa_percentage", "rollnumber"],
    },
    auto: {
        description: "General Document Extraction",
        type: SchemaType.OBJECT,
        properties: {
            documentType: { type: SchemaType.STRING },
            extractedText: { type: SchemaType.STRING },
            summary: { type: SchemaType.STRING },
        },
    }
};

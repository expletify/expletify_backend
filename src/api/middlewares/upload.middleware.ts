import multer from 'multer';

// memory storage: file.buffer available directly
const storage = multer.memoryStorage();

const fileFilter = (req: unknown, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error('Unsupported file type'));
  }
  cb(null, true);
};

export const uploadSingleMemory = multer({
  storage,
  fileFilter,
  limits: { fileSize: 15 * 1024 * 1024 },
}).single('file');

export const uploadMultipleMemory = multer({
  storage,
  fileFilter,
  limits: { fileSize: 15 * 1024 * 1024 },
}).array('files', 10);

const excelFilter = (req: unknown, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimeTypes = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv',
    'application/csv',
    'text/x-csv',
    'application/x-csv',
    'text/comma-separated-values',
    'text/x-comma-separated-values',
    'application/octet-stream'
  ];
  
  const allowedExtensions = ['.xlsx', '.xls', '.csv'];
  const lastDotIndex = file.originalname.lastIndexOf('.');
  const fileExtension = lastDotIndex !== -1 ? file.originalname.toLowerCase().substring(lastDotIndex) : '';

  if (allowedMimeTypes.includes(file.mimetype) || allowedExtensions.includes(fileExtension)) {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file type. Please upload an Excel or CSV file.'));
  }
};

export const uploadExcel = multer({
  storage,
  fileFilter: excelFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
}).single('file');

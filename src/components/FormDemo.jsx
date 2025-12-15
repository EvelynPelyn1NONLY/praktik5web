import React, { useState } from 'react';

const FormDemo = () => {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    password: '',
    usia: '',
    jurusan: '',
    semester: '1',
    newsletter: false,
    gender: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [touched, setTouched] = useState({});

  // Handle Input Change
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error ketika user mulai mengetik
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  // Handle Blur (ketika input kehilangan fokus)
  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched(prevTouched => ({
      ...prevTouched,
      [name]: true
    }));
  };

  // Validasi Form
  const validateForm = () => {
    const newErrors = {};

    // Validasi Nama
    if (!formData.nama.trim()) {
      newErrors.nama = 'Nama lengkap harus diisi';
    } else if (formData.nama.trim().length < 2) {
      newErrors.nama = 'Nama minimal 2 karakter';
    }

    // Validasi Email
    if (!formData.email) {
      newErrors.email = 'Email harus diisi';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }

    // Validasi Password
    if (!formData.password) {
      newErrors.password = 'Password harus diisi';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }

    // Validasi Usia
    if (!formData.usia) {
      newErrors.usia = 'Usia harus diisi';
    } else if (formData.usia < 17 || formData.usia > 60) {
      newErrors.usia = 'Usia harus antara 17 - 60 tahun';
    }

    // Validasi Jurusan
    if (!formData.jurusan) {
      newErrors.jurusan = 'Jurusan harus dipilih';
    }

    // Validasi Gender
    if (!formData.gender) {
      newErrors.gender = 'Jenis kelamin harus dipilih';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submit
  const handleSubmit = (event) => {
    event.preventDefault();
    if (validateForm()) {
      console.log('Data form berhasil:', formData);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }
  };

  // Reset Form
  const handleReset = () => {
    setFormData({
      nama: '',
      email: '',
      password: '',
      usia: '',
      jurusan: '',
      semester: '1',
      newsletter: false,
      gender: '',
    });
    setErrors({});
    setTouched({});
  };

  // Check jika field memiliki error dan sudah di-touch
  const hasError = (fieldName) => {
    return errors[fieldName] && touched[fieldName];
  };
  
  // Bagian return (JSX) akan mengikuti kode di file praktikum berikutnya
  return (
    <div className="form-demo">
      <h2>Demo Form Handling</h2>
      {isSubmitted && (
        <div className="success-message">
          Form berhasil dikirim! Data sudah tersimpan.
        </div>
      )}
      <form onSubmit={handleSubmit} onReset={handleReset} className="form-container">
        {/* Nama Lengkap */}
        <div className="form-group">
          <label htmlFor="nama" className="form-label">
            Nama Lengkap *
          </label>
          <input
            type="text"
            id="nama"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${hasError('nama') ? 'error' : ''}`}
            placeholder="Masukkan nama lengkap"
          />
          {hasError('nama') && <span className="error-text">{errors.nama}</span>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email" className="form-label">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${hasError('email') ? 'error' : ''}`}
            placeholder="contoh@email.com"
          />
          {hasError('email') && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password" className="form-label">
            Password *
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${hasError('password') ? 'error' : ''}`}
            placeholder="Minimal 6 karakter"
          />
          {hasError('password') && <span className="error-text">{errors.password}</span>}
        </div>

        {/* Usia */}
        <div className="form-group">
          <label htmlFor="usia" className="form-label">
            Usia *
          </label>
          <input
            type="number"
            id="usia"
            name="usia"
            value={formData.usia}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-input ${hasError('usia') ? 'error' : ''}`}
            placeholder="17 - 60"
            min="17"
            max="60"
          />
          {hasError('usia') && <span className="error-text">{errors.usia}</span>}
        </div>

        {/* Gender */}
        <div className="form-group">
          <label className="form-label">Jenis Kelamin *</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="Laki-laki"
                checked={formData.gender === 'Laki-laki'}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              Laki-laki
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="Perempuan"
                checked={formData.gender === 'Perempuan'}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              Perempuan
            </label>
          </div>
          {hasError('gender') && <span className="error-text">{errors.gender}</span>}
        </div>

        {/* Jurusan */}
        <div className="form-group">
          <label htmlFor="jurusan" className="form-label">
            Jurusan *
          </label>
          <select
            id="jurusan"
            name="jurusan"
            value={formData.jurusan}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`form-select ${hasError('jurusan') ? 'error' : ''}`}
          >
            <option value="">Pilih Jurusan</option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
            <option value="Manajemen Bisnis">Manajemen Bisnis</option>
          </select>
          {hasError('jurusan') && <span className="error-text">{errors.jurusan}</span>}
        </div>
        
        {/* Semester (Select) */}
        <div className="form-group">
          <label htmlFor="semester" className="form-label">
            Semester
          </label>
          <select
            id="semester"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            className="form-select"
          >
            <option value="1">1 (Satu)</option>
            <option value="2">2 (Dua)</option>
            <option value="3">3 (Tiga)</option>
            <option value="4">4 (Empat)</option>
          </select>
        </div>

        {/* Newsletter (Checkbox) */}
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="newsletter"
              checked={formData.newsletter}
              onChange={handleChange}
            />
            Saya ingin berlangganan newsletter
          </label>
        </div>

        {/* Action Buttons */}
        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            Kirim Data
          </button>
          <button type="reset" className="btn btn-secondary">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormDemo;
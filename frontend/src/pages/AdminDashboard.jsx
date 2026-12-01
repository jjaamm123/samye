import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Accordion } from '@base-ui/react/accordion';
import {
  Check,
  ChevronDown,
  LogOut,
  Plus,
  RefreshCw,
  X,
} from 'lucide-react';
import { AlertDialog } from '../components/ui/AlertDialog';
import { Skeleton } from '../components/ui/Skeleton';
import { cn } from '../lib/cn';

const EMPTY_DAY = { day: '', title: '', description: '' };

const EMPTY_TOUR = {
  title: '',
  destination: 'Nepal',
  duration: '',
  experienceTheme: [],
  subTheme: [],
  travelStyle: [],
  season: [],
  location: '',
  price: { amount: '', displayType: 'starting_from' },
  localPrice: '',
  difficulty: 'Moderate',
  description: '',
  cardImage: '',
  heroImage: '',
  galleryImages: [],
  includedRaw: '',
  excludedRaw: '',
  itinerary: [],
};

const EMPTY_ADVENTURE = {
  title: '',
  location: '',
  sportType: '',
  duration: '',
  price: '',
  localPrice: '',
  minAge: '16+',
  intensity: 'Moderate',
  description: '',
  cardImage: '',
  heroImage: '',
  galleryImages: [],
  includedRaw: '',
  excludedRaw: '',
  itinerary: [],
};

const EMPTY_GALLERY = {
  title: '',
  country: 'Nepal',
  location: '',
  category: 'Scenic Views',
  mediaType: 'image',
  mediaUrl: '',
};

const INQUIRY_STATUS_STYLE = {
  new: 'border-l-royal',
  contacted: 'border-l-amber-500',
  converted: 'border-l-emerald-500',
  closed: 'border-l-slate-400',
};

const INQUIRY_DOT_STYLE = {
  new: 'bg-royal',
  contacted: 'bg-amber-500',
  converted: 'bg-emerald-500',
  closed: 'bg-slate-400',
};

function AdminDashboard() {
  const [tab, setTab] = useState('tours');
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    localStorage.removeItem('samye_admin_token');
    navigate('/admin/login', { replace: true });
  }, [navigate]);

  const [tours, setTours] = useState([]);
  const [adventures, setAdventures] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [galleries, setGalleries] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loadingLeads, setLoadingLeads] = useState(false);

  const [formData, setFormData] = useState(EMPTY_TOUR);
  const [editingId, setEditingId] = useState(null);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formError, setFormError] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);

  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const authHeaders = useCallback(
    () => ({
      headers: {
        Authorization: `Bearer ${localStorage.getItem('samye_admin_token') || ''}`,
      },
    }),
    []
  );

  const fetchTours = useCallback(
    () =>
      axios
        .get(`${import.meta.env.VITE_API_URL}/api/tours`)
        .then((r) => setTours(Array.isArray(r.data) ? r.data : []))
        .catch(console.error),
    []
  );

  const fetchAdventures = useCallback(
    () =>
      axios
        .get(`${import.meta.env.VITE_API_URL}/api/adventures`)
        .then((r) => setAdventures(Array.isArray(r.data) ? r.data : []))
        .catch(console.error),
    []
  );

  const fetchGalleries = useCallback(
    () =>
      axios
        .get(`${import.meta.env.VITE_API_URL}/api/gallery`)
        .then((r) => setGalleries(Array.isArray(r.data) ? r.data : []))
        .catch(console.error),
    []
  );

  const fetchInquiries = useCallback(() => {
    setLoadingInquiries(true);
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/inquiries`, authHeaders())
      .then((r) => setInquiries(Array.isArray(r.data) ? r.data : []))
      .catch(console.error)
      .finally(() => setLoadingInquiries(false));
  }, [authHeaders]);

  const fetchLeads = useCallback(() => {
    setLoadingLeads(true);
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/leads`, authHeaders())
      .then((r) => setLeads(Array.isArray(r.data) ? r.data : []))
      .catch(console.error)
      .finally(() => setLoadingLeads(false));
  }, [authHeaders]);

  useEffect(() => {
    fetchTours();
    fetchAdventures();
    fetchGalleries();
  }, [fetchTours, fetchAdventures, fetchGalleries]);

  const handleTabSwitch = (newTab) => {
    setTab(newTab);
    setEditingId(null);
    setSubmitStatus(null);
    setFormError('');
    setUploadError('');
    if (newTab === 'tours') setFormData(EMPTY_TOUR);
    if (newTab === 'adventures') setFormData(EMPTY_ADVENTURE);
    if (newTab === 'gallery') setFormData(EMPTY_GALLERY);
    if (newTab === 'inquiries' && inquiries.length === 0) fetchInquiries();
    if (newTab === 'leads' && leads.length === 0) fetchLeads();
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormError('');
    setUploadError('');
    const priceObj =
      item.price && typeof item.price === 'object'
        ? {
          amount: item.price.amount ?? '',
          displayType: item.price.displayType ?? 'starting_from',
        }
        : { amount: item.price ?? '', displayType: 'starting_from' };
    setFormData({
      ...item,
      price: priceObj,
      includedRaw: item.included?.join(', ') || '',
      excludedRaw: item.excluded?.join(', ') || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormError('');
    setUploadError('');
    if (tab === 'tours') setFormData(EMPTY_TOUR);
    else if (tab === 'adventures') setFormData(EMPTY_ADVENTURE);
    else if (tab === 'gallery') setFormData(EMPTY_GALLERY);
  };

  const handleChange = (e) =>
    setFormData((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleCheckboxChange = (e, field) => {
    const value = e.target.value;
    setFormData((f) => {
      const currentArray = f[field] || [];
      if (e.target.checked) return { ...f, [field]: [...currentArray, value] };
      return { ...f, [field]: currentArray.filter((v) => v !== value) };
    });
  };

  const addDay = () =>
    setFormData((f) => ({
      ...f,
      itinerary: [...f.itinerary, { ...EMPTY_DAY, day: f.itinerary.length + 1 }],
    }));

  const updateDay = (index, field, value) =>
    setFormData((f) => ({
      ...f,
      itinerary: f.itinerary.map((d, i) =>
        i === index ? { ...d, [field]: value } : d
      ),
    }));

  const removeDay = (index) =>
    setFormData((f) => ({
      ...f,
      itinerary: f.itinerary
        .filter((_, i) => i !== index)
        .map((d, i) => ({ ...d, day: i + 1 })),
    }));

  const uploadSingleMediaToCloud = async (file) => {
    const uploadData = new FormData();
    uploadData.append('image', file);
    const token = localStorage.getItem('samye_admin_token') || '';
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/upload`,
      uploadData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.imageUrl;
  };

  const handleSingleFileUpload = async (e, fieldName) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingImage(true);
    setUploadError('');
    try {
      const url = await uploadSingleMediaToCloud(file);
      setFormData((f) => ({ ...f, [fieldName]: url }));
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      } else {
        setUploadError(
          `Failed to upload ${fieldName}. Ensure the file format and size are supported.`
        );
      }
      console.error(err);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploadingImage(true);
    setUploadError('');
    try {
      const urls = await Promise.all(
        files.map((file) => uploadSingleMediaToCloud(file))
      );
      setFormData((f) => ({
        ...f,
        galleryImages: [...(f.galleryImages || []), ...urls],
      }));
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      } else {
        const errMsg = err.response?.data?.message || err.message || 'Unknown error';
        setUploadError(`Batch image upload failed: ${errMsg}`);
      }
      console.error('[Gallery Upload Error]:', err);
    } finally {
      setUploadingImage(false);
    }
  };

  const removeGalleryImage = (indexToRemove) => {
    setFormData((f) => ({
      ...f,
      galleryImages: f.galleryImages.filter((_, index) => index !== indexToRemove),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitStatus(null);

    if (tab === 'gallery') {
      if (!formData.mediaUrl) {
        setFormError('Please upload a media file before publishing.');
        return;
      }
      axios
        .post(`${import.meta.env.VITE_API_URL}/api/gallery`, formData, authHeaders())
        .then(() => {
          setSubmitStatus('success');
          fetchGalleries();
          setFormData(EMPTY_GALLERY);
          setTimeout(() => setSubmitStatus(null), 4000);
        })
        .catch((err) => {
          console.error(err);
          setSubmitStatus('error');
          setFormError(err.response?.data?.message || 'Failed to save gallery asset.');
        });
      return;
    }

    if (!formData.cardImage || !formData.heroImage) {
      setFormError('Please upload both a Card Image and a Hero Image before saving.');
      return;
    }

    const payload = {
      ...formData,
      price: {
        amount: Number(formData.price?.amount) || 0,
        displayType: formData.price?.displayType || 'starting_from',
      },
      included: formData.includedRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      excluded: formData.excludedRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    delete payload.includedRaw;
    delete payload.excludedRaw;

    const endpoint = `${import.meta.env.VITE_API_URL}/api/${tab}`;
    const request = editingId
      ? axios.put(`${endpoint}/${editingId}`, payload, authHeaders())
      : axios.post(endpoint, payload, authHeaders());

    request
      .then(() => {
        setSubmitStatus('success');
        tab === 'tours' ? fetchTours() : fetchAdventures();
        cancelEdit();
        setTimeout(() => setSubmitStatus(null), 4000);
      })
      .catch((err) => {
        console.error('[Submit Error]:', err);
        setSubmitStatus('error');
        const errMsg = err.response?.data?.message || err.message;
        setFormError(`Failed to save package: ${errMsg}`);
      });
  };

  const confirmDelete = () => {
    if (!deleteTargetId) return;
    setDeleting(true);
    axios
      .delete(
        `${import.meta.env.VITE_API_URL}/api/${tab}/${deleteTargetId}`,
        authHeaders()
      )
      .then(() => {
        if (tab === 'tours') fetchTours();
        else if (tab === 'adventures') fetchAdventures();
        else fetchGalleries();
        setDeleteTargetId(null);
      })
      .catch(console.error)
      .finally(() => setDeleting(false));
  };

  const updateInquiryStatus = (id, status) => {
    axios
      .patch(
        `${import.meta.env.VITE_API_URL}/api/inquiries/${id}`,
        { status },
        authHeaders()
      )
      .then(() => fetchInquiries())
      .catch(console.error);
  };

  const activeData =
    tab === 'tours' ? tours : tab === 'adventures' ? adventures : galleries;
  const isTour = tab === 'tours';
  const newInquiryCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div className="flex min-h-dvh flex-col bg-cream lg:flex-row">
      {/* Sidebar */}
      <aside className="flex w-full shrink-0 flex-col bg-navy py-6 text-white lg:sticky lg:top-0 lg:h-dvh lg:w-64">
        <div className="mb-5 border-b border-white/10 px-6 pb-5">
          <span className="block font-serif text-xl font-normal text-white">Samye</span>
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-gold">Admin Panel</span>
        </div>

        <nav aria-label="Admin sections" className="flex flex-wrap gap-1 px-3 lg:flex-col">
          {[
            { id: 'tours', label: 'Tours' },
            { id: 'adventures', label: 'Adventures' },
            { id: 'gallery', label: 'Media Gallery' },
            { id: 'inquiries', label: 'Inquiries', badge: newInquiryCount, badgeTone: 'bg-crimson text-white' },
            { id: 'leads', label: 'Leads', badge: leads.length, badgeTone: 'bg-gold text-navy' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabSwitch(item.id)}
              className={cn(
                'flex items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors duration-150 cursor-pointer',
                tab === item.id
                  ? 'bg-royal text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              )}
            >
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span
                  className={cn(
                    'ml-2 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums',
                    item.badgeTone
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}

          <Link
            to="/"
            className="rounded-lg px-4 py-2.5 text-sm font-medium text-white/70 no-underline transition-colors duration-150 hover:bg-white/10 hover:text-white"
          >
            View Live Site
          </Link>
        </nav>

        <div className="mt-6 border-t border-white/10 px-5 pt-4 lg:mt-auto">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-crimson/35 bg-crimson/15 px-4 py-2.5 text-sm font-semibold text-red-200 transition-colors duration-150 hover:bg-crimson hover:text-white cursor-pointer"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-10">
        {(tab === 'tours' || tab === 'adventures') && (
          <div className="space-y-8">
            <div className="border-b border-sand pb-5">
                <h1 className="font-serif text-3xl font-normal text-navy text-balance">
                  {isTour ? 'Tour' : 'Adventure'} Management
                </h1>
                <p className="mt-1 text-sm text-muted-ink">
                  Add, edit, and remove {tab}.
                </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-sand bg-ivory shadow-sm">
              <div className="flex items-center justify-between border-b border-sand px-6 py-4">
                  <h2 className="font-serif text-lg font-normal text-navy">
                    {editingId ? 'Edit' : 'Add New'} {isTour ? 'Package' : 'Adventure'}
                  </h2>
                  {editingId && (
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="rounded-md border border-sand px-3 py-1.5 text-xs font-semibold text-slate-ink hover:border-royal hover:text-royal cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
                <div className="space-y-1.5">
                    <label htmlFor="admin-title" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Title
                    </label>
                    <input
                      id="admin-title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    />
                </div>

                {isTour ? (
                  <>
                    <div className="space-y-1.5">
                        <label htmlFor="admin-destination" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Destination
                        </label>
                        <select
                          id="admin-destination"
                          name="destination"
                          value={formData.destination || ''}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                        >
                          <option>Nepal</option>
                          <option>Tibet</option>
                          <option>India</option>
                        </select>
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="admin-location" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Location / Region
                        </label>
                        <input
                          id="admin-location"
                          name="location"
                          value={formData.location || ''}
                          onChange={handleChange}
                          placeholder="e.g. Annapurna Region"
                          className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="admin-difficulty" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Difficulty
                        </label>
                        <select
                          id="admin-difficulty"
                          name="difficulty"
                          value={formData.difficulty || ''}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                        >
                          <option>Easy</option>
                          <option>Moderate</option>
                          <option>Hard</option>
                          <option>Challenging</option>
                        </select>
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                        <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Experience Themes
                        </span>
                        <div className="flex flex-wrap gap-4 py-1">
                          {[
                            'Adventure & Active',
                            'Nature & Discovery',
                            'Culture & Lifestyle',
                            'Leisure & Scenic',
                          ].map((t) => (
                            <label key={t} className="inline-flex items-center gap-2 text-sm text-navy cursor-pointer">
                              <input
                                type="checkbox"
                                value={t}
                                checked={(formData.experienceTheme || []).includes(t)}
                                onChange={(e) => handleCheckboxChange(e, 'experienceTheme')}
                              />
                              {t}
                            </label>
                          ))}
                        </div>
                    </div>

                    <div className="space-y-1.5 md:col-span-2">
                        <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Sub-Themes
                        </span>
                        <div className="flex flex-wrap gap-4 py-1">
                          {[
                            'Walking and Hiking Vacations',
                            'Adventure Vacations',
                            'Wildlife Vacations',
                            'Leisure Vacations',
                            'Cultural Vacations',
                            'Foodie Vacations',
                          ].map((t) => (
                            <label key={t} className="inline-flex items-center gap-2 text-sm text-navy cursor-pointer">
                              <input
                                type="checkbox"
                                value={t}
                                checked={(formData.subTheme || []).includes(t)}
                                onChange={(e) => handleCheckboxChange(e, 'subTheme')}
                              />
                              {t}
                            </label>
                          ))}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Travel Styles
                        </span>
                        <div className="flex flex-wrap gap-3 py-1">
                          {[
                            'All',
                            'Family',
                            'Group',
                            'Solo',
                            'Couples',
                            'Honeymoon',
                            'Anniversary',
                            'Tailor-Made',
                          ].map((t) => (
                            <label key={t} className="inline-flex items-center gap-1.5 text-sm text-navy cursor-pointer">
                              <input
                                type="checkbox"
                                value={t}
                                checked={(formData.travelStyle || []).includes(t)}
                                onChange={(e) => handleCheckboxChange(e, 'travelStyle')}
                              />
                              {t}
                            </label>
                          ))}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Best Seasons
                        </span>
                        <div className="flex flex-wrap gap-4 py-1">
                          {['Spring', 'Summer', 'Fall', 'Winter'].map((s) => (
                            <label key={s} className="inline-flex items-center gap-1.5 text-sm text-navy cursor-pointer">
                              <input
                                type="checkbox"
                                value={s}
                                checked={(formData.season || []).includes(s)}
                                onChange={(e) => handleCheckboxChange(e, 'season')}
                              />
                              {s}
                            </label>
                          ))}
                        </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-1.5">
                        <label htmlFor="admin-adv-location" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Location
                        </label>
                        <input
                          id="admin-adv-location"
                          name="location"
                          value={formData.location || ''}
                          onChange={handleChange}
                          required
                          className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label htmlFor="admin-sport-type" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Sport Type
                        </label>
                        <input
                          id="admin-sport-type"
                          name="sportType"
                          value={formData.sportType || ''}
                          onChange={handleChange}
                          required
                          placeholder="e.g. Rafting"
                          className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label htmlFor="admin-intensity" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Intensity
                        </label>
                        <select
                          id="admin-intensity"
                          name="intensity"
                          value={formData.intensity || ''}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                        >
                          <option>Easy</option>
                          <option>Moderate</option>
                          <option>Intense</option>
                          <option>Extreme</option>
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label htmlFor="admin-min-age" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          Minimum Age
                        </label>
                        <input
                          id="admin-min-age"
                          name="minAge"
                          value={formData.minAge || ''}
                          onChange={handleChange}
                          placeholder="e.g. 16+"
                          className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                        />
                    </div>
                  </>
                )}

                <div className="space-y-1.5">
                    <label htmlFor="admin-duration" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Duration
                    </label>
                    <input
                      id="admin-duration"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      required
                      placeholder="e.g. 14 Days"
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="admin-price-amount" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Price Amount (USD)
                    </label>
                    <input
                      id="admin-price-amount"
                      type="number"
                      name="price.amount"
                      value={formData.price?.amount ?? ''}
                      onChange={(e) =>
                        setFormData((f) => ({
                          ...f,
                          price: { ...f.price, amount: e.target.value },
                        }))
                      }
                      required
                      placeholder="e.g. 1200"
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="admin-price-display" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Price Display Type
                    </label>
                    <select
                      id="admin-price-display"
                      name="price.displayType"
                      value={formData.price?.displayType ?? 'starting_from'}
                      onChange={(e) =>
                        setFormData((f) => ({
                          ...f,
                          price: { ...f.price, displayType: e.target.value },
                        }))
                      }
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    >
                      <option value="starting_from">Starting From (shows &quot;Starting from $X&quot;)</option>
                      <option value="exact">Exact Price (shows &quot;$X&quot;)</option>
                      <option value="por">Price on Request (hides amount)</option>
                    </select>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="admin-local-price" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Local Price (NPR)
                    </label>
                    <input
                      id="admin-local-price"
                      type="number"
                      name="localPrice"
                      value={formData.localPrice}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                    <label htmlFor="admin-card-image" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Card Image (Required)
                    </label>
                    <input
                      id="admin-card-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleSingleFileUpload(e, 'cardImage')}
                      className="w-full rounded-lg border border-sand bg-ivory p-2 text-sm text-navy"
                    />
                    {formData.cardImage && (
                      <img
                        src={formData.cardImage}
                        alt="Card Preview"
                        className="mt-2 h-28 w-40 rounded-lg border border-sand object-cover"
                      />
                    )}
                </div>

                <div className="space-y-1.5 md:col-span-2">
                    <label htmlFor="admin-hero-image" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Hero Image (Required)
                    </label>
                    <input
                      id="admin-hero-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleSingleFileUpload(e, 'heroImage')}
                      className="w-full rounded-lg border border-sand bg-ivory p-2 text-sm text-navy"
                    />
                    {formData.heroImage && (
                      <img
                        src={formData.heroImage}
                        alt="Hero Preview"
                        className="mt-2 max-h-48 w-full rounded-lg border border-sand object-cover"
                      />
                    )}
                </div>

                <div className="space-y-1.5 md:col-span-2">
                    <label htmlFor="admin-gallery-upload" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Gallery Images (Select up to 10)
                    </label>
                    <input
                      id="admin-gallery-upload"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleGalleryUpload}
                      className="w-full rounded-lg border border-sand bg-ivory p-2 text-sm text-navy"
                    />
                    {uploadingImage && (
                      <p className="text-xs text-muted-ink">Uploading images to Cloudinary...</p>
                    )}
                    {uploadError && (
                      <p className="text-xs font-semibold text-crimson">{uploadError}</p>
                    )}

                    {formData.galleryImages?.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2.5">
                        {formData.galleryImages.map((url, index) => (
                          <div key={url + index} className="relative">
                            <img
                              src={url}
                              alt={`Gallery ${index + 1}`}
                              className="size-24 rounded-lg border border-sand object-cover"
                            />
                            <button
                              type="button"
                              aria-label={`Remove gallery image ${index + 1}`}
                              onClick={() => removeGalleryImage(index)}
                              className="absolute top-1.5 right-1.5 inline-flex size-6 items-center justify-center rounded-full bg-crimson text-white shadow-xs hover:bg-red-700 cursor-pointer"
                            >
                              <X className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                </div>

                <div className="space-y-1.5 md:col-span-2">
                    <label htmlFor="admin-desc" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Description
                    </label>
                    <textarea
                      id="admin-desc"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full resize-y rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                    <label htmlFor="admin-included" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Included (comma-separated)
                    </label>
                    <input
                      id="admin-included"
                      name="includedRaw"
                      value={formData.includedRaw}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    />
                </div>

                <div className="space-y-1.5 md:col-span-2">
                    <label htmlFor="admin-excluded" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Excluded (comma-separated)
                    </label>
                    <input
                      id="admin-excluded"
                      name="excludedRaw"
                      value={formData.excludedRaw}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal"
                    />
                </div>

                <div className="space-y-3 md:col-span-2">
                    <span className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Itinerary Phases
                    </span>
                    {formData.itinerary.map((day, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 items-start gap-3 rounded-lg border border-sand bg-cream p-3 sm:grid-cols-[auto_1fr_1.4fr_auto]"
                      >
                        <span className="inline-flex items-center justify-center rounded-full bg-royal px-3 py-1.5 text-xs font-bold text-white tabular-nums">
                          {isTour ? 'Day' : 'Phase'} {day.day}
                        </span>
                        <input
                          placeholder="Title"
                          value={day.title}
                          onChange={(e) => updateDay(index, 'title', e.target.value)}
                          required
                          className="w-full rounded-lg border border-sand bg-ivory px-3 py-2 text-sm text-navy"
                        />
                        <textarea
                          placeholder="Details..."
                          value={day.description}
                          onChange={(e) => updateDay(index, 'description', e.target.value)}
                          rows={2}
                          className="w-full rounded-lg border border-sand bg-ivory px-3 py-2 text-sm text-navy"
                        />
                        <button
                          type="button"
                          aria-label={`Remove ${isTour ? 'Day' : 'Phase'} ${day.day}`}
                          onClick={() => removeDay(index)}
                          className="inline-flex size-8 items-center justify-center rounded-md border border-crimson/25 bg-red-50 text-crimson hover:bg-crimson hover:text-white cursor-pointer"
                        >
                          <X className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addDay}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-royal bg-royal/5 px-4 py-2 text-xs font-bold text-royal hover:bg-royal/10 cursor-pointer"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                      Add {isTour ? 'Day' : 'Phase'}
                    </button>
                </div>

                <div className="space-y-3 md:col-span-2">
                  {submitStatus === 'success' && (
                    <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                      <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      Successfully saved!
                    </div>
                  )}
                  {(submitStatus === 'error' || formError) && (
                    <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-crimson">
                      <X className="size-4 shrink-0" aria-hidden="true" />
                      {formError || 'Failed to save. Check the console.'}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={uploadingImage}
                    className="w-full rounded-lg bg-royal py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-royal-hover disabled:opacity-60 cursor-pointer"
                  >
                    {editingId ? 'Update' : 'Publish'} {isTour ? 'Tour' : 'Adventure'}
                  </button>
                </div>
              </form>
            </div>

            {/* Active Items Table */}
            <div className="overflow-hidden rounded-xl border border-sand bg-ivory shadow-sm">
              <div className="flex items-center justify-between border-b border-sand px-6 py-4">
                  <h2 className="font-serif text-lg font-normal text-navy">
                    Active {isTour ? 'Tours' : 'Adventures'}
                  </h2>
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-muted-ink tabular-nums">
                    {activeData.length} total
                  </span>
              </div>

              {activeData.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-sm text-muted-ink">No {tab} added yet.</p>
                  <button
                    type="button"
                    onClick={() => (isTour ? fetchTours() : fetchAdventures())}
                    className="mt-3 rounded-lg border border-sand px-4 py-2 text-xs font-semibold text-royal hover:border-royal cursor-pointer"
                  >
                    Refresh List
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="border-b border-sand bg-cream font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          <th className="px-5 py-3.5">Title</th>
                          <th className="px-5 py-3.5">{isTour ? 'Destination' : 'Location'}</th>
                          <th className="px-5 py-3.5">Price</th>
                          <th className="px-5 py-3.5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                      {activeData.map((item) => (
                        <tr key={item._id} className="border-b border-sand/70 last:border-b-0 hover:bg-cream/60">
                          <td className="px-5 py-3.5 text-sm font-semibold text-navy">{item.title}</td>
                          <td className="px-5 py-3.5">
                              <span className="inline-block rounded bg-royal/10 px-2.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-royal">
                                {isTour ? item.destination : item.location}
                              </span>
                          </td>
                            <td className="px-5 py-3.5 font-serif text-sm font-normal text-royal tabular-nums">
                              {isTour
                                ? typeof item.price === 'object'
                                  ? `$${item.price?.amount ?? '—'} (${item.price?.displayType ?? ''})`
                                  : `$${item.price}`
                                : `$${item.price}`}
                            </td>
                            <td className="px-5 py-3.5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                className="mr-3 text-sm font-semibold text-royal hover:underline cursor-pointer"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTargetId(item._id)}
                                className="rounded border border-crimson/25 bg-red-50 px-3 py-1 text-xs font-bold text-crimson transition-colors duration-150 hover:bg-crimson hover:text-white cursor-pointer"
                              >
                                Delete
                              </button>
                            </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {tab === 'gallery' && (
          <div className="space-y-8">
            <div className="border-b border-sand pb-5">
                <h1 className="font-serif text-3xl font-normal text-navy text-balance">
                  Media Gallery
                </h1>
                <p className="mt-1 text-sm text-muted-ink">
                  Upload photos and videos for the public gallery.
                </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-sand bg-ivory shadow-sm">
              <div className="border-b border-sand px-6 py-4">
                <h2 className="font-serif text-lg font-normal text-navy">Upload New Media</h2>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">
                <div className="space-y-1.5">
                    <label htmlFor="gal-title" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Title (e.g. &quot;Sunrise at EBC&quot;)
                    </label>
                    <input
                      id="gal-title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy"
                    />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="gal-country" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Country
                    </label>
                    <select
                      id="gal-country"
                      name="country"
                      value={formData.country || 'Nepal'}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy"
                    >
                      <option value="Nepal">Nepal</option>
                      <option value="Tibet">Tibet</option>
                      <option value="India">India</option>
                    </select>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="gal-location" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Location / Sublocation
                    </label>
                    <input
                      id="gal-location"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Pokhara, Everest Base Camp"
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy"
                    />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="gal-category" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Category
                    </label>
                    <select
                      id="gal-category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy"
                    >
                      <option value="Scenic Views">Scenic Views</option>
                      <option value="Customer Moments">Customer Moments</option>
                    </select>
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="gal-type" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Media Type
                    </label>
                    <select
                      id="gal-type"
                      name="mediaType"
                      value={formData.mediaType}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-sand bg-ivory px-3.5 py-2 text-sm text-navy"
                    >
                      <option value="image">Image</option>
                      <option value="video">Video</option>
                    </select>
                </div>

                <div className="space-y-1.5 md:col-span-2">
                    <label htmlFor="gal-file" className="block font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                      Upload File
                    </label>
                    <input
                      id="gal-file"
                      type="file"
                      accept={formData.mediaType === 'video' ? 'video/*' : 'image/*'}
                      onChange={(e) => handleSingleFileUpload(e, 'mediaUrl')}
                      className="w-full rounded-lg border border-sand bg-ivory p-2 text-sm text-navy"
                    />
                    {uploadingImage && (
                      <p className="text-xs text-muted-ink">
                        Pushing to Cloudinary (this may take a moment for videos)...
                      </p>
                    )}
                    {uploadError && (
                      <p className="text-xs font-semibold text-crimson">{uploadError}</p>
                    )}

                    {formData.mediaUrl && formData.mediaType === 'image' && (
                      <img
                        src={formData.mediaUrl}
                        alt="Preview"
                        className="mt-2 h-36 w-52 rounded-lg border border-sand object-cover"
                      />
                    )}
                    {formData.mediaUrl && formData.mediaType === 'video' && (
                      <video
                        src={formData.mediaUrl}
                        controls
                        className="mt-2 w-72 rounded-lg border border-sand"
                      />
                    )}
                </div>

                <div className="space-y-3 md:col-span-2">
                  {submitStatus === 'success' && (
                    <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                      <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      Uploaded successfully!
                    </div>
                  )}
                  {(submitStatus === 'error' || formError) && (
                    <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-crimson">
                      <X className="size-4 shrink-0" aria-hidden="true" />
                      {formError || 'Failed to save.'}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={uploadingImage}
                    className="w-full rounded-lg bg-royal py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-royal-hover disabled:opacity-60 cursor-pointer"
                  >
                    Publish to Gallery
                  </button>
                </div>
              </form>
            </div>

            <div className="overflow-hidden rounded-xl border border-sand bg-ivory p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between border-b border-sand pb-4">
                  <h2 className="font-serif text-lg font-normal text-navy">
                    Live Gallery Assets
                  </h2>
                  <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-muted-ink tabular-nums">
                    {galleries.length} total
                  </span>
              </div>

              {galleries.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-muted-ink">No gallery assets uploaded yet.</p>
                  <button
                    type="button"
                    onClick={fetchGalleries}
                    className="mt-3 rounded-lg border border-sand px-4 py-2 text-xs font-semibold text-royal hover:border-royal cursor-pointer"
                  >
                    Refresh Gallery
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {galleries.map((item) => (
                    <div
                      key={item._id}
                      className="relative overflow-hidden rounded-lg border border-sand bg-ivory"
                    >
                      {item.mediaType === 'video' ? (
                        <video
                          src={item.mediaUrl}
                          className="h-36 w-full bg-navy object-cover"
                        />
                      ) : (
                        <img
                          src={item.mediaUrl}
                          alt={item.title}
                          className="h-36 w-full object-cover"
                        />
                      )}
                      <div className="p-3">
                        <p className="truncate text-sm font-semibold text-navy">
                          {item.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted-ink">
                          {item.category} · {item.location}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDeleteTargetId(item._id)}
                        className="absolute top-2 right-2 rounded bg-crimson px-2 py-1 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Inquiries Tab */}
        {tab === 'inquiries' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-sand pb-5">
                <h1 className="font-serif text-3xl font-normal text-navy text-balance">
                  Inquiries
                </h1>
                <button
                  type="button"
                  onClick={fetchInquiries}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sand bg-ivory px-4 py-2 text-xs font-semibold text-navy hover:border-royal hover:text-royal cursor-pointer"
                >
                  <RefreshCw className="size-3.5" aria-hidden="true" />
                  Refresh
                </button>
            </div>

            {loadingInquiries ? (
              <div className="space-y-3" aria-busy="true">
                {[1, 2, 3].map((n) => (
                  <Skeleton key={n} className="h-16 w-full rounded-xl" />
                ))}
              </div>
            ) : inquiries.length === 0 ? (
              <div className="rounded-xl border border-sand bg-ivory p-12 text-center">
                <p className="text-sm text-muted-ink">No customer inquiries yet.</p>
                <button
                  type="button"
                  onClick={fetchInquiries}
                  className="mt-4 rounded-lg bg-royal px-5 py-2 text-sm font-semibold text-white hover:bg-royal-hover cursor-pointer"
                >
                  Refresh Inquiries
                </button>
              </div>
            ) : (
              <Accordion.Root className="space-y-3">
                {inquiries.map((inq) => (
                  <Accordion.Item
                    key={inq._id}
                    value={inq._id}
                    className={cn(
                      'overflow-hidden rounded-xl border border-sand border-l-4 bg-ivory shadow-xs',
                      INQUIRY_STATUS_STYLE[inq.status] || 'border-l-slate-300'
                    )}
                  >
                    <Accordion.Header className="m-0">
                      <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-cream/70 cursor-pointer">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={cn(
                              'size-2.5 shrink-0 rounded-full',
                              INQUIRY_DOT_STYLE[inq.status] || 'bg-slate-400'
                            )}
                          />
                          <div className="min-w-0">
                            <span className="font-semibold text-sm text-navy">
                              {inq.name}
                            </span>
                            <span className="ml-2 text-xs text-muted-ink">
                              {inq.email}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="text-xs text-muted-ink tabular-nums">
                            {new Date(inq.createdAt).toLocaleDateString()}
                          </span>
                          <ChevronDown
                            className="size-4 text-muted-ink transition-transform duration-150 group-data-[panel-open]:rotate-180"
                            aria-hidden="true"
                          />
                        </div>
                      </Accordion.Trigger>
                    </Accordion.Header>

                    <Accordion.Panel className="border-t border-sand/70 px-5 py-4 text-sm text-slate-ink space-y-3">
                      <p>
                        <strong className="text-navy">Subject:</strong> {inq.subject}
                      </p>
                      <p className="whitespace-pre-wrap text-pretty">
                        <strong className="text-navy">Message:</strong> {inq.message}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {['new', 'contacted', 'converted', 'closed'].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => updateInquiryStatus(inq._id, s)}
                            className={cn(
                              'rounded-md border px-3 py-1.5 text-xs font-bold capitalize transition-colors duration-150 cursor-pointer',
                              inq.status === s
                                ? 'border-royal bg-royal text-white'
                                : 'border-sand bg-ivory text-slate-ink hover:border-royal hover:text-royal'
                            )}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            )}
          </div>
        )}

        {/* Leads Tab */}
        {tab === 'leads' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-sand pb-5">
              <div>
                  <h1 className="font-serif text-3xl font-normal text-navy text-balance">
                    Captured Leads
                  </h1>
                  <p className="mt-1 text-sm text-muted-ink">
                    Visitors who downloaded the tour itinerary.
                  </p>
              </div>
              <button
                type="button"
                onClick={fetchLeads}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sand bg-ivory px-4 py-2 text-xs font-semibold text-navy hover:border-royal hover:text-royal cursor-pointer"
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
                Refresh
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-sand bg-ivory shadow-sm">
              <div className="flex items-center justify-between border-b border-sand px-6 py-4">
                <h2 className="font-serif text-lg font-normal text-navy">Lead List</h2>
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-muted-ink tabular-nums">
                  {leads.length} total
                </span>
              </div>

              {loadingLeads ? (
                <div className="space-y-3 p-6" aria-busy="true">
                  {[1, 2, 3].map((n) => (
                    <Skeleton key={n} className="h-10 w-full" />
                  ))}
                </div>
              ) : leads.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-sm text-muted-ink">
                    No leads captured yet. They will appear here once visitors fill in the itinerary modal.
                  </p>
                  <button
                    type="button"
                    onClick={fetchLeads}
                    className="mt-4 rounded-lg bg-royal px-5 py-2 text-sm font-semibold text-white hover:bg-royal-hover cursor-pointer"
                  >
                    Refresh Leads
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="border-b border-sand bg-cream font-sans text-xs font-semibold uppercase tracking-[0.15em] text-muted-ink">
                          <th className="px-5 py-3.5">Name</th>
                          <th className="px-5 py-3.5">Email</th>
                          <th className="px-5 py-3.5">WhatsApp</th>
                          <th className="px-5 py-3.5">Tour</th>
                          <th className="px-5 py-3.5">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                      {leads.map((lead) => (
                        <tr key={lead._id} className="border-b border-sand/70 last:border-b-0">
                          <td className="px-5 py-3.5 text-sm font-semibold text-navy">
                            {lead.name}
                          </td>
                          <td className="px-5 py-3.5 text-sm">
                            <a
                              href={`mailto:${lead.email}`}
                              className="text-royal no-underline hover:underline"
                            >
                              {lead.email}
                            </a>
                          </td>
                          <td className="px-5 py-3.5 text-sm tabular-nums">
                            {lead.whatsapp ? (
                              <a
                                href={`https://wa.me/${lead.whatsapp.replace(/\D/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-emerald-700 no-underline hover:underline"
                              >
                                {lead.whatsapp}
                              </a>
                            ) : (
                              <span className="text-muted-ink">—</span>
                            )}
                          </td>
                          <td className="px-5 py-3.5">
                              <span className="inline-block rounded bg-royal/10 px-2.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-royal">
                                {lead.tourTitle || lead.tourId?.title || '—'}
                              </span>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-muted-ink tabular-nums">
                            {new Date(lead.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <AlertDialog
        open={Boolean(deleteTargetId)}
        onOpenChange={(open) => {
          if (!open) setDeleteTargetId(null);
        }}
        title="Delete item permanently?"
        description="This action cannot be undone. The item will be permanently removed from the catalog."
        confirmLabel="Delete Item"
        onConfirm={confirmDelete}
        loading={deleting}
      />
    </div>
  );
}

export default AdminDashboard;

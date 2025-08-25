import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/hooks/useI18n';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const { t, language } = useI18n();

  const testimonials = [
    {
      id: 1,
      nameEn: 'Ahmed Hassan',
      nameAr: 'أحمد حسن',
      titleEn: 'Student, Cairo',
      titleAr: 'طالب، القاهرة',
      rating: 5,
      testimonialEn: 'Techno Vision has completely changed my university experience. I can navigate campus independently and even recognize my classmates.',
      testimonialAr: 'تكنو فيجن غيرت تجربتي الجامعية تماماً. أستطيع التنقل في الحرم الجامعي بشكل مستقل وحتى التعرف على زملائي.',
      avatar: 'أح',
      color: 'bg-primary-500'
    },
    {
      id: 2,
      nameEn: 'Fatma Ali',
      nameAr: 'فاطمة علي',
      titleEn: 'Teacher, Alexandria',
      titleAr: 'مدرسة، الإسكندرية',
      rating: 5,
      testimonialEn: 'The person recognition feature is incredible. I can now greet my students by name and feel more connected to my classroom.',
      testimonialAr: 'ميزة التعرف على الأشخاص رائعة. أستطيع الآن تحية طلابي بأسمائهم وأشعر بارتباط أكبر بفصلي.',
      avatar: 'ف',
      color: 'bg-secondary-500'
    },
    {
      id: 3,
      nameEn: 'Mohamed Farid',
      nameAr: 'محمد فريد',
      titleEn: 'Professional, Giza',
      titleAr: 'محترف، الجيزة',
      rating: 5,
      testimonialEn: 'The obstacle detection gives me confidence to walk in unfamiliar areas. It\'s like having a trusted guide with me always.',
      testimonialAr: 'اكتشاف العوائق يعطيني الثقة للمشي في أماكن غير مألوفة. إنه مثل وجود دليل موثوق معي دائماً.',
      avatar: 'م',
      color: 'bg-green-500'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section 
      className="py-20 bg-white dark:bg-gray-900" 
      role="region" 
      aria-labelledby="testimonials-heading"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 
            id="testimonials-heading" 
            className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white"
          >
            {t('testimonials.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => {
            const name = language === 'ar' ? testimonial.nameAr : testimonial.nameEn;
            const title = language === 'ar' ? testimonial.titleAr : testimonial.titleEn;
            const content = language === 'ar' ? testimonial.testimonialAr : testimonial.testimonialEn;

            return (
              <Card 
                key={testimonial.id}
                className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-600"
              >
                <CardContent className="p-8 space-y-6">
                  {/* Quote Icon */}
                  <div className="flex justify-center">
                    <Quote className="w-8 h-8 text-primary-500 opacity-50" aria-hidden="true" />
                  </div>

                  {/* Customer Info */}
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${testimonial.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-bold text-lg">
                        {testimonial.avatar}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        {name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {title}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex justify-center space-x-1" aria-label={`Rating: ${testimonial.rating} out of 5 stars`}>
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Testimonial Content */}
                  <blockquote className="text-gray-700 dark:text-gray-300 leading-relaxed text-center italic">
                    "{content}"
                  </blockquote>

                  {/* Verified Badge */}
                  <div className="flex justify-center">
                    <div className="inline-flex items-center space-x-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full" aria-hidden="true" />
                      <span className="font-medium">Verified Customer</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              500+
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">
              Happy Customers
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              4.9/5
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">
              Average Rating
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              98%
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">
              Satisfaction Rate
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl lg:text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              24/7
            </div>
            <div className="text-gray-600 dark:text-gray-400 text-sm">
              Support Available
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

# Quick Start Guide - UI Component Library

## 🚀 Getting Started

All new UI components are ready to use! They're already integrated into your project.

### Prerequisites
All dependencies are already installed:
- ✅ React 19.2.0
- ✅ Framer Motion 12.27.0
- ✅ Lucide React 0.562.0
- ✅ Tailwind CSS 4.1.18

---

## 📦 What's New

### Component Library (12+ components)
Located in `src/components/ui/`:
- Button
- Card
- Toast
- Modal
- Skeleton
- Spinner
- Badge
- Tooltip
- Input & Textarea
- LazyImage
- ScrollProgress
- FadeIn
- BackToTop

### Utilities (`src/lib/utils.js`)
- Class name utility: `cn()`
- Formatting: `formatCurrency()`, `formatNumber()`, `formatDate()`
- Performance: `debounce()`, `throttle()`
- Helpers: `scrollToElement()`, `copyToClipboard()`, etc.

### Custom Hooks
- `useIntersectionObserver` - Viewport detection
- `useMediaQuery` - Responsive hooks
- `useIsMobile`, `useIsTablet`, `useIsDesktop`
- `usePrefersReducedMotion`

---

## 🎯 5-Minute Quick Start

### 1. Use the Button Component

Replace old buttons:
```jsx
// ❌ Old way
<button className="btn-galactic">Click me</button>

// ✅ New way
import Button from './components/ui/Button';
<Button variant="primary">Click me</Button>
```

### 2. Add Toast Notifications

```jsx
import { useToast } from './components/ui/Toast';

function MyComponent() {
  const { addToast } = useToast();

  const handleClick = () => {
    addToast({
      message: 'Success!',
      type: 'success'
    });
  };

  return <Button onClick={handleClick}>Show Toast</Button>;
}
```

### 3. Create Cards

```jsx
import Card from './components/ui/Card';

<Card variant="glass">
  <Card.Header>
    <Card.Title>Title</Card.Title>
    <Card.Description>Description</Card.Description>
  </Card.Header>
  <Card.Content>
    Your content here
  </Card.Content>
</Card>
```

### 4. Add Loading States

```jsx
import Spinner from './components/ui/Spinner';
import { SkeletonCard } from './components/ui/Skeleton';

// Show spinner
{loading && <Spinner />}

// Show skeleton while loading
{loading ? <SkeletonCard /> : <YourContent />}
```

### 5. Improve Forms

```jsx
import Input from './components/ui/Input';
import { Mail } from 'lucide-react';

<Input
  label="Email"
  type="email"
  leftIcon={Mail}
  placeholder="Enter email"
  error={errors.email}
  required
/>
```

---

## 💡 Common Use Cases

### Contact Form
```jsx
import Button from './components/ui/Button';
import Input, { Textarea } from './components/ui/Input';
import { useToast } from './components/ui/Toast';
import { Mail, User } from 'lucide-react';

function ContactForm() {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Your submit logic

    addToast({
      message: 'Message sent!',
      type: 'success'
    });
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="Name" leftIcon={User} required />
      <Input label="Email" type="email" leftIcon={Mail} required />
      <Textarea label="Message" rows={6} required />
      <Button type="submit" loading={loading} fullWidth>
        Send Message
      </Button>
    </form>
  );
}
```

### Product Card
```jsx
import Card from './components/ui/Card';
import Badge from './components/ui/Badge';
import Button from './components/ui/Button';
import LazyImage from './components/ui/LazyImage';
import { ShoppingCart } from 'lucide-react';

function ProductCard({ product }) {
  return (
    <Card variant="hover">
      <LazyImage
        src={product.image}
        alt={product.name}
        height="200px"
        className="rounded-t-xl"
      />
      <Card.Content className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          {product.isNew && <Badge variant="success">New</Badge>}
        </div>
        <p className="text-secondary text-sm mb-4">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold">₹{product.price}</span>
          <Button size="sm" rightIcon={<ShoppingCart />}>
            Add to Cart
          </Button>
        </div>
      </Card.Content>
    </Card>
  );
}
```

### Modal Dialog
```jsx
import { useState } from 'react';
import Modal from './components/ui/Modal';
import Button from './components/ui/Button';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Open Modal
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Action"
        size="md"
      >
        <p>Are you sure you want to proceed?</p>
        <div className="flex gap-3 mt-6">
          <Button variant="ghost" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setIsOpen(false)}>
            Confirm
          </Button>
        </div>
      </Modal>
    </>
  );
}
```

### Scroll Animations
```jsx
import FadeIn from './components/ui/FadeIn';

<FadeIn direction="up" delay={0.2}>
  <h2 className="text-4xl font-bold">
    This fades in when you scroll
  </h2>
</FadeIn>

// Stagger multiple elements
import { FadeInStagger } from './components/ui/FadeIn';

<FadeInStagger staggerDelay={0.1} direction="left">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
  <Card>Item 3</Card>
</FadeInStagger>
```

---

## 🎨 Customization

### Modify Colors
All components use Tailwind CSS classes defined in [src/index.css](src/index.css#L4-L52).

To change accent colors, update these variables:
```css
/* src/index.css */
--color-accent-primary: #FF1493;  /* Electric Pink */
--color-purple: #7C3AED;          /* Purple */
```

### Add Custom Variants

Extend the Button component:
```jsx
// In your component
<Button className="bg-blue-500 hover:bg-blue-600">
  Custom Blue Button
</Button>
```

Or create your own variant:
```jsx
// Add to Button.jsx
const buttonVariants = {
  // ... existing variants
  custom: 'bg-blue-500 text-white hover:bg-blue-600',
};
```

---

## 📱 Responsive Design

### Use Media Query Hooks
```jsx
import { useIsMobile, useIsTablet } from './hooks/useMediaQuery';

function MyComponent() {
  const isMobile = useIsMobile();

  return (
    <div>
      {isMobile ? (
        <MobileLayout />
      ) : (
        <DesktopLayout />
      )}
    </div>
  );
}
```

### Responsive Utilities
```jsx
// Full width on mobile, auto on desktop
<Button fullWidth={isMobile}>
  Responsive Button
</Button>

// Different sizes
<Button size={isMobile ? 'sm' : 'lg'}>
  Adaptive Size
</Button>
```

---

## ♿ Accessibility

All components are built with accessibility in mind:

- ✅ Keyboard navigation
- ✅ Focus visible states
- ✅ ARIA labels
- ✅ Screen reader support
- ✅ Reduced motion support

### Best Practices
```jsx
// Always provide labels
<Input label="Email" aria-label="Email address" />

// Use semantic buttons
<Button>Click me</Button>  // ✅ Good
<div onClick={...}>Click</div>  // ❌ Bad

// Provide alt text
<LazyImage src="..." alt="Product showcase" />
```

---

## ⚡ Performance Tips

### 1. Lazy Load Images
```jsx
import LazyImage from './components/ui/LazyImage';

<LazyImage
  src="/large-image.jpg"
  alt="Description"
  blurDataURL="/tiny-blur.jpg"
/>
```

### 2. Use Skeleton Screens
```jsx
import { SkeletonCard } from './components/ui/Skeleton';

{loading ? <SkeletonCard /> : <ActualCard />}
```

### 3. Debounce Expensive Operations
```jsx
import { debounce } from './lib/utils';

const handleSearch = debounce((query) => {
  // Expensive search operation
}, 300);
```

### 4. Respect Reduced Motion
```jsx
import { usePrefersReducedMotion } from './hooks/useMediaQuery';

const prefersReducedMotion = usePrefersReducedMotion();

<FadeIn disabled={prefersReducedMotion}>
  <Content />
</FadeIn>
```

---

## 🐛 Troubleshooting

### Toasts not appearing?
Make sure `ToastProvider` wraps your app (already done in [App.jsx:108](src/App.jsx#L108)):
```jsx
<ToastProvider>
  <YourApp />
</ToastProvider>
```

### Animations not working?
Check if `framer-motion` is installed:
```bash
npm install framer-motion
```

### Styles not applying?
Ensure Tailwind is configured correctly and `src/index.css` is imported.

---

## 📚 Next Steps

1. **Explore Examples** - Check [COMPONENT_EXAMPLES.jsx](COMPONENT_EXAMPLES.jsx) for complete usage examples

2. **Read Full Documentation** - See [ENHANCEMENTS.md](ENHANCEMENTS.md) for comprehensive docs

3. **Customize Components** - Modify variants and styles to match your brand

4. **Add to Existing Pages** - Start replacing old components with new ones

5. **Build New Features** - Use the component library to build faster

---

## 🤝 Support

For questions or issues:
1. Check [ENHANCEMENTS.md](ENHANCEMENTS.md) for detailed documentation
2. Review [COMPONENT_EXAMPLES.jsx](COMPONENT_EXAMPLES.jsx) for usage patterns
3. Inspect existing components for implementation details

---

## ✨ Summary

You now have access to:
- **12+ Production-Ready Components**
- **15+ Utility Functions**
- **Custom React Hooks**
- **Comprehensive Loading States**
- **Toast Notification System**
- **Scroll Animations**
- **Accessibility Built-in**
- **Mobile-First Responsive Design**

Start enhancing your website today! 🚀

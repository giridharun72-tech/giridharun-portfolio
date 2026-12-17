import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import App from '../src/App';
import { ThemeProvider } from '../src/context/ThemeContext';
import ThemeToggle from '../src/components/common/ThemeToggle';
import Projects from '../src/components/Projects';
import Contact from '../src/components/Contact';
import { PROJECTS } from '../src/data/portfolioData';

vi.mock('@vercel/analytics/react', () => ({
  Analytics: () => null,
}));

describe('Portfolio UI smoke tests', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('light', 'dark');
  });

  it('renders App cleanly without uncaught errors or console errors', () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(<App initialPath="/" />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Giridharun S/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /^Projects$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Get in Touch/i })
    ).toBeInTheDocument();
    expect(consoleErrorSpy).not.toHaveBeenCalled();

    consoleErrorSpy.mockRestore();
  }, 15000);

  it('toggles between Dark and Day themes cleanly', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.classList.contains('light')).toBe(false);

    const toggleButton = screen.getByRole('button', { name: /Toggle theme/i });
    expect(toggleButton).toHaveAttribute('title', 'Switch to Day Mode');
    fireEvent.click(toggleButton);

    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(toggleButton).toHaveAttribute('title', 'Switch to Night Mode');

    fireEvent.click(toggleButton);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.classList.contains('light')).toBe(false);
    expect(toggleButton).toHaveAttribute('title', 'Switch to Day Mode');
  });

  it('renders ProjectEvidenceStrip with error fallback and opens ProjectModal on click', () => {
    render(
      <ThemeProvider>
        <Projects />
      </ThemeProvider>
    );

    const firstProject = PROJECTS[0];
    const firstMedia = firstProject.media?.[0];
    expect(firstMedia).toBeDefined();

    const firstImage = screen.getByAltText(
      `${firstProject.title} - ${firstMedia!.label}`
    );
    expect(firstImage).toBeInTheDocument();

    // Simulate all images failing on the first project card and verify graceful collapse
    const mediaItems = (firstProject.media ?? []).filter((m) => m.type === 'image');
    for (const item of mediaItems) {
      const img = screen.queryByAltText(`${firstProject.title} - ${item.label}`);
      if (img) {
        fireEvent.error(img);
      }
    }
    for (const item of mediaItems) {
      expect(
        screen.queryByAltText(`${firstProject.title} - ${item.label}`)
      ).not.toBeInTheDocument();
    }

    // Open ProjectModal from a project card
    const viewButtons = screen.getAllByRole('button', { name: /View Case Study/i });
    fireEvent.click(viewButtons[0]);

    const dialog = screen.getByRole('dialog', { name: firstProject.title });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(firstProject.title)).toBeInTheDocument();
  });

  it('renders Contact without exposing phone number and enforces maxLength + 10s cooldown', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const { container } = render(
      <ThemeProvider>
        <Contact />
      </ThemeProvider>
    );

    expect(container.textContent).not.toContain('8508277981');
    expect(screen.queryByText(/Copy Phone/i)).not.toBeInTheDocument();

    const nameInput = screen.getByLabelText(/^Name$/i) as HTMLInputElement;
    const emailInput = screen.getByLabelText(/^Email$/i) as HTMLInputElement;
    const messageInput = screen.getByLabelText(/^Message$/i) as HTMLTextAreaElement;

    expect(nameInput.maxLength).toBe(100);
    expect(emailInput.maxLength).toBe(120);
    expect(messageInput.maxLength).toBe(2000);

    fireEvent.change(nameInput, { target: { value: 'Recruiter Test' } });
    fireEvent.change(emailInput, { target: { value: 'recruiter@example.com' } });
    fireEvent.change(messageInput, {
      target: { value: 'Interested in discussing embedded systems internship.' },
    });

    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    const cooldownBtn = await screen.findByRole('button', { name: /Sent \(10s\)/i });
    expect(cooldownBtn).toBeDisabled();

    vi.unstubAllGlobals();
  });

  it('opens ResumeModal from View Resume buttons and only exposes download inside the viewer', async () => {
    render(<App initialPath="/" />);

    const resumeButtons = screen.getAllByRole('button', { name: /View Resume/i });
    expect(resumeButtons.length).toBeGreaterThanOrEqual(3);

    fireEvent.click(resumeButtons[0]);

    const dialog = await screen.findByRole('dialog', { name: /Giridharun S — Resume/i });
    expect(dialog).toBeInTheDocument();

    const downloadLinks = within(dialog).getAllByRole('link', { name: /Download PDF/i });
    expect(downloadLinks.length).toBeGreaterThanOrEqual(1);
    expect(downloadLinks[0]).toHaveAttribute('href', '/assets/giridharun_resume.pdf');
    expect(downloadLinks[0]).toHaveAttribute('download', 'Giridharun_S_Resume.pdf');

    const newTabLinks = within(dialog).getAllByRole('link', { name: /Open in New Tab/i });
    expect(newTabLinks.length).toBeGreaterThanOrEqual(1);
    expect(newTabLinks[0]).toHaveAttribute('href', '/assets/giridharun_resume.pdf');
    expect(newTabLinks[0]).toHaveAttribute('target', '_blank');
    expect(newTabLinks[0]).toHaveAttribute('rel', 'noopener noreferrer');

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Giridharun S — Resume/i })).not.toBeInTheDocument();
    });
  }, 15000);
});

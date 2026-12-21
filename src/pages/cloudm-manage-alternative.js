import Comparison from '@/components/PageComponents/AlternativePage/Comparison';
import ProductFeatures from '@/components/PageComponents/PricePage/ProductFeature';
import PageLayout from '@/components/PageLayout';
import Link from 'next/link';

const rowData = [
    {
      col1: "Simple Pricing",
      col2: "Understand your commercial commitments clearly and transparently.",
      img1: true,
      img2: true,
      info2:"CloudM publishes Essential ($1.50) and Pro ($3.00) prices per user/month, billed annually. Enterprise is quoted."
    },
    {
      col1: "Free 30-Day Trial Available",
      col2: "Fully experience how you can better manage Google Workspace before committing",
      img1: true,
      img2: false,
      info2:"CloudM's pricing page doesn't publish trial terms; each plan links to a quote request. Patronum's 30-day free trial gives full access to all features."
    },
    {
      col1: "Automated Billing",
      col2: "Automatically Renew subscription",
      img1: true,
      img2: false,
    },
    {
        col1: "Simple Install via Google Workspace Marketplace",
        col2: "All apps in the Google Workspace Marketplace are reviewed by Google before they are published. This helps to ensure that the apps are secure and reliable.",
        img1: true,
        img2: true,
      },
      {
        col1: "Integration with 3rd party SaaS applications",
        col2: "Manage 3rd party license provisioning and deprovisioning",
        img1: false,
        img2: true,
        info1:"Patronum is exclusively for Google Workspace, with extremely deep integration."
      },
      {
        col1: "Centralized User Management",
        col2: "Grants administrators granular access over their Google Workspace environment.",
        img1: true,
        img2: true,
      },
      {
        col1: "Real-time Google Workspace administration",
        col2: "Manage your Google Workspace user directly, in real-time. No need to wait for reindexing or database synchronization",
        img1: true,
        img2: false,
      },
      {
        col1: "Role Based Access",
        col2: "Create Google admin roles, to enable delegated administration via extensive permission customization.",
        img1: true,
        img2: true,
      },
      {
        col1: "People Directory",
        col2: "User-centric people finder, enables employees to locate and connect with colleagues effectively.",
        img1: true,
        img2: true,
      },
      {
        col1: "Mobile Contact Sync",
        col2: "Sync Google Directory Contact information with user mobile devices for native experience.",
        img1: true,
        img2: false,
      },
      {
        col1: "Google Drive Management",
        col2: "Manage your users' Google Drive and Shared Drives with full rights and text searching capabilities.",
        img1: true,
        img2: true,
        info2:"CloudM Essential manages any user's My Drive and shows Shared Drives. Shared Drive management starts at Pro."
      },
      {
        col1: "Bulk Operations",
        col2: "Perform user updates in bulk.",
        img1: true,
        img2: true,
      },
      {
        col1: "Group Management",
        col2: "Manage all your Google Groups",
        img1: true,
        img2: true,
      },
      {
        col1: "Dynamic Groups",
        col2: "Automatically manage Google Group membership based on custom criteria.",
        img1: true,
        img2: true,
      },
      {
        col1: "Automated Onboarding",
        col2: "Create policies to onboard new users or to perform actions on existing users on the account",
        img1: true,
        img2: true,
      },
      {
        col1: "Automated Offboarding",
        col2: "Create policies to offboard leavers",
        img1: true,
        img2: true,
      },
      {
        col1: "Reporting",
        col2: "Comprehensive reports",
        img1: true,
        img2: false,
      },
      {
        col1: "Email Signature Management",
        col2: "Automatically deploy Gmail email signatures directly to users.",
        img1: true,
        img2: true,
      },
      {
        col1: "Email Signature Templates",
        col2: "Create email signature templates in order to make managing different email signature branding simple.",
        img1: true,
        img2: true,
      },
      {
        col1: "Email Archiving and Migration",
        col2: "Migrate and archive email for leavers",
        img1: true,
        img2: true,
        info1:"Patronum Archive moves a leaver's email, in Mbox format, and Google Vault data to your organization's own Google Cloud Storage bucket. You can search it and restore a full mailbox or individual emails. Patronum Archive doesn't cover Drive or Chat.",
        info2:"CloudM archives a leaver's Gmail, Drive and Chat data, and leaver archiving is included from the Essential plan. The customer bears the cost of the cloud storage directly with their cloud provider."
      },
      {
        col1: "Google Drive Compliance",
        col2: "Unshare files from both internal and external users in order to keep data safe and secure.",
        img1: true,
        img2: true,
        info2:"CloudM Essential identifies risky Shared Drives. Bulk changes to sharing, permissions and ownership across users and Shared Drives are on Enterprise."
      },
      {
        col1: "Real-time 24x7 support via chat",
        col2: "Get support from an expert right when and where you need it.",
        img1: true,
        img2: false,
      },
  ];

export default function CloudMManage() {

    return (
        <>
            <PageLayout
                pageTitle1="Look no further,"
                pageTitle2="your alternative for CloudM Manage is here!!"
                pagePara=""
                imgSrc="/about.svg"
                title={"Pricing for Patronum: A Google Workspace Manager"}
                description={"Patronum provides a better way to manage Google Workspace (G Suite). It fully automates all administrator and user tasks to ensure an efficient, effective, and secure process. For pricing information, please visit our website."}
                url={"cloudm-manage-alternative"}
                img={""}
                date_published={"2023-04-24T12:00"}
                date_modified={"2026-12-14T12:00"}
                keywords={"Google Workspace"}
            >
                <Comparison
                    data={rowData}
                    product={"CloudM Manage"}
                    columnLabel={"CloudM Automate & Protect"}
                    productprice={"$18"}
                    productpriceInfo={"CloudM Automate & Protect Essential is $1.50 per user/month, billed annually ($18 per user per year), and includes daily backup and leaver data archiving. Pro is $3.00 per user/month and Enterprise is custom, per CloudM's pricing page on December 10, 2026."}
                    patronumPriceInfo={"$8 for Patronum and $16 for Patronum Plus, per user per year, billed annually. Patronum Backup is a separate add-on at $3 per user per month, and Patronum Archive is $2 per archived account per year."}
                    introExtra={"CloudM now sells its Google Workspace management plans as Automate & Protect."}
                >
                    <h3 className='lg:text-2xl text-[6vw] font-medium md:text-[5vw] mb-[2vw] lg:mb-[1.5vw]'>Backup, archiving and price</h3>
                    <p className='content-p mb-[4vw] lg:mb-[1vw]'>
                        CloudM includes backup and leaver archiving in its Automate &amp; Protect plans, starting with Essential at $1.50 per user/month, billed annually. Patronum{"'"}s base plan costs $8 per user per year ($16 for Patronum Plus), and Patronum Backup is a separate add-on at $3 per user per month, so compare the plans your organization actually needs.
                    </p>
                    <p className='content-p mb-[4vw] lg:mb-[1vw]'>
                        Patronum Archive moves a leaver{"'"}s email, in Mbox format, and Google Vault data to your own Google Cloud Storage bucket, with search and restore. It doesn{"'"}t archive Drive or Chat; Patronum{"'"}s offboarding policies hand Drive files over to an executor or a Shared Drive instead.
                    </p>
                    <p className='content-p'>
                        For the full picture, including offboarding depth, Drive tools and cost examples, read{" "}
                        <Link href="/cloudm-vs-patronum" className='text-primary underline'>CloudM vs Patronum for Google Workspace: Features and Pricing</Link>.
                    </p>
                </Comparison>
                <ProductFeatures/>
            </PageLayout>
        </>
    )
}
